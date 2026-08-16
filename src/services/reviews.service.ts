import { reviews } from "@/data/reviews";

export const reviewsService = {
  async getReviews() {
    return reviews;
  },
};
