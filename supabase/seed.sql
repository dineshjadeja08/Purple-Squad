insert into public.cities (name, slug, state, country, is_active) values
  ('Chennai', 'chennai', 'Tamil Nadu', 'India', true),
  ('Tirupattur', 'tirupattur', 'Tamil Nadu', 'India', true),
  ('Vellore', 'vellore', 'Tamil Nadu', 'India', true)
on conflict (slug) do update set name = excluded.name, state = excluded.state, is_active = excluded.is_active;

insert into public.service_areas (city_id, name, slug, pincode, is_active)
select c.id, area.name, area.slug, area.pincode, true
from public.cities c
join (values
  ('chennai', 'Anna Nagar', 'anna-nagar', '600040'),
  ('chennai', 'Adyar', 'adyar', '600020'),
  ('tirupattur', 'Tirupattur Town', 'tirupattur-town', '635601'),
  ('vellore', 'Katpadi', 'katpadi', '632007')
) as area(city_slug, name, slug, pincode) on area.city_slug = c.slug
on conflict (pincode) do update set name = excluded.name, is_active = true;

insert into public.service_categories (name, slug, description, icon, sort_order, is_active) values
  ('AC Services', 'ac-services', 'Cleaning, repair, gas refill and installation.', 'Wind', 1, true),
  ('Cleaning', 'cleaning', 'Deep cleaning for homes and kitchens.', 'Sparkles', 2, false),
  ('Plumbing', 'plumbing', 'Leaks, fittings and urgent repairs.', 'Wrench', 3, false),
  ('Electrical', 'electrical', 'Switches, wiring and appliance checks.', 'Zap', 4, false),
  ('Appliance Repair', 'appliance-repair', 'Fridge, washer and kitchen appliance repair.', 'Plug', 5, false),
  ('Painting', 'painting', 'Interior touch-ups and full room painting.', 'Paintbrush', 6, false)
on conflict (slug) do update set description = excluded.description, icon = excluded.icon, is_active = excluded.is_active;

insert into public.services (category_id, name, slug, short_description, description, thumbnail_url, is_active, is_featured, sort_order)
select c.id, s.name, s.slug, s.short_description, s.description, s.thumbnail_url, true, s.featured, s.sort_order
from public.service_categories c
join (values
  ('AC Services', 'AC General Service', 'ac-general-service', 'Routine cleaning and performance check.', 'Routine maintenance covering cleaning and cooling performance checks.', 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80', true, 1),
  ('AC Services', 'AC Foam Jet Service', 'ac-foam-jet-service', 'Premium foam wash for cleaner cooling.', 'Foam jet treatment for indoor coils, filters and blower surfaces.', 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80', true, 2),
  ('AC Services', 'AC Check-up', 'ac-check-up', 'Diagnosis for cooling, leakage or noise issues.', 'Technician visit to identify root cause and share a transparent estimate.', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80', false, 3),
  ('AC Services', 'AC Repair', 'ac-repair', 'Expert repair for AC problems.', 'Repair support for common split and window AC issues.', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80', false, 4),
  ('AC Services', 'AC Gas Refill', 'ac-gas-refill', 'Gas pressure check and refill.', 'Gas refill support with pressure checks and leak inspection.', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80', false, 5),
  ('AC Services', 'AC Installation', 'ac-installation', 'Split and window AC installation.', 'Professional AC installation with neat finishing.', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80', false, 6),
  ('AC Services', 'AC Uninstallation', 'ac-uninstallation', 'Safe AC removal and packing.', 'Careful AC uninstallation for shifting or replacement.', 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80', false, 7)
) as s(category_name, name, slug, short_description, description, thumbnail_url, featured, sort_order) on s.category_name = c.name
on conflict (slug) do update set short_description = excluded.short_description, description = excluded.description, thumbnail_url = excluded.thumbnail_url, is_active = true;

insert into public.service_packages (service_id, name, slug, short_description, description, base_price_paise, discounted_price_paise, duration_minutes, warranty_days, is_active, is_popular, sort_order)
select s.id, p.name, p.slug, p.short_description, p.description, p.base_price_paise, p.discounted_price_paise, p.duration_minutes, p.warranty_days, true, p.popular, p.sort_order
from public.services s
join (values
  ('ac-general-service', 'General Service', 'ac-general-service-package', 'Routine cleaning and performance check.', 'Filter cleaning, coil inspection, drain check and cooling performance review.', 69900, 54900, 45, 7, true, 1),
  ('ac-foam-jet-service', 'Foam Jet Service', 'ac-foam-jet-service-package', 'Premium foam wash for better airflow.', 'Foam jet treatment for indoor coils and blower surfaces.', 99900, 79900, 60, 10, true, 2),
  ('ac-check-up', 'Check-up Visit', 'ac-check-up-package', 'Best for diagnosing AC issues.', 'Cooling, leakage, noise and power issue diagnosis.', 39900, null, 30, 0, false, 3),
  ('ac-repair', 'Repair Visit', 'ac-repair-package', 'Repair diagnosis and minor adjustment.', 'Approval-based repair visit with transparent estimate.', 49900, null, 75, 30, false, 4),
  ('ac-gas-refill', 'Gas Refill', 'ac-gas-refill-package', 'Gas pressure check and refill.', 'Pressure test, leak scan and gas refill estimate.', 149900, 129900, 90, 15, false, 5),
  ('ac-installation', 'Installation', 'ac-installation-package', 'Professional AC installation.', 'Mounting, pipe fitting, drain setup and cooling test.', 169900, null, 150, 15, false, 6),
  ('ac-uninstallation', 'Uninstallation', 'ac-uninstallation-package', 'Safe AC uninstallation.', 'Removal, basic packing and site cleanup.', 99900, null, 90, 7, false, 7)
) as p(service_slug, name, slug, short_description, description, base_price_paise, discounted_price_paise, duration_minutes, warranty_days, popular, sort_order) on p.service_slug = s.slug
on conflict (slug) do update set base_price_paise = excluded.base_price_paise, discounted_price_paise = excluded.discounted_price_paise, is_active = true;

insert into public.service_package_inclusions (package_id, text, sort_order)
select sp.id, x.text, x.sort_order
from public.service_packages sp
join (values
  ('ac-general-service-package', 'Indoor unit cleaning', 1),
  ('ac-general-service-package', 'Outdoor unit inspection', 2),
  ('ac-foam-jet-service-package', 'Foam jet wash', 1),
  ('ac-foam-jet-service-package', 'Drain check', 2),
  ('ac-check-up-package', 'Cooling test', 1),
  ('ac-repair-package', 'Repair estimate', 1),
  ('ac-gas-refill-package', 'Pressure check', 1),
  ('ac-installation-package', 'Indoor and outdoor mounting', 1)
) as x(package_slug, text, sort_order) on x.package_slug = sp.slug
on conflict do nothing;

insert into public.service_package_exclusions (package_id, text, sort_order)
select sp.id, x.text, x.sort_order
from public.service_packages sp
join (values
  ('ac-general-service-package', 'Spare parts', 1),
  ('ac-foam-jet-service-package', 'Gas refill', 1),
  ('ac-check-up-package', 'Repair labor', 1),
  ('ac-repair-package', 'Major spare parts', 1),
  ('ac-gas-refill-package', 'Leak repair parts', 1),
  ('ac-installation-package', 'Extra copper pipe', 1)
) as x(package_slug, text, sort_order) on x.package_slug = sp.slug
on conflict do nothing;

insert into public.service_package_steps (package_id, title, description, sort_order)
select sp.id, x.title, x.description, x.sort_order
from public.service_packages sp
join (values
  ('ac-general-service-package', 'Inspect', 'Inspect unit condition.', 1),
  ('ac-general-service-package', 'Clean', 'Clean filters and coils.', 2),
  ('ac-foam-jet-service-package', 'Protect', 'Cover nearby surfaces.', 1),
  ('ac-foam-jet-service-package', 'Foam wash', 'Apply foam treatment and clean.', 2),
  ('ac-check-up-package', 'Diagnose', 'Identify root cause.', 1)
) as x(package_slug, title, description, sort_order) on x.package_slug = sp.slug
on conflict do nothing;

insert into public.service_area_packages (service_area_id, package_id, price_paise, discounted_price_paise, is_available)
select sa.id, sp.id, sp.base_price_paise, sp.discounted_price_paise, true
from public.service_areas sa
cross join public.service_packages sp
where sa.pincode in ('635601', '600040', '600020')
on conflict (service_area_id, package_id) do update
set price_paise = excluded.price_paise, discounted_price_paise = excluded.discounted_price_paise, is_available = true;

insert into public.service_slots (service_area_id, date, start_time, end_time, capacity, booked_count, is_active)
select sa.id, current_date + offset.day_offset, slot.start_time::time, slot.end_time::time, 5, 0, true
from public.service_areas sa
cross join generate_series(0, 6) as offset(day_offset)
cross join (values
  ('08:00', '09:00'),
  ('09:30', '10:30'),
  ('11:00', '12:00'),
  ('13:00', '14:00'),
  ('14:30', '15:30'),
  ('16:00', '17:00'),
  ('18:00', '19:00'),
  ('19:30', '20:30')
) as slot(start_time, end_time)
where sa.pincode in ('635601', '600040', '600020')
on conflict (service_area_id, date, start_time) do nothing;

insert into public.coupons (code, discount_type, discount_value, minimum_order_paise, maximum_discount_paise, expires_at, is_active)
values
  ('WELCOME100', 'flat', 10000, 49900, null, now() + interval '1 year', true),
  ('SUMMER10', 'percent', 10, 89900, 15000, now() + interval '1 year', true),
  ('ACCARE', 'flat', 7500, 69900, null, now() + interval '1 year', true),
  ('OLDCARE', 'flat', 10000, 49900, null, now() - interval '1 day', true)
on conflict (code) do update set is_active = excluded.is_active;
