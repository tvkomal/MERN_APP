import { createUserRepo, getUsersRepo } from "../repositories/user.repository.js";

export const createUserService = async (userData) => {
  return await createUserRepo(userData);
};

export const getUsersService = async () => {
  return await getUsersRepo();
};
