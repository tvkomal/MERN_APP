import { createUserService, getUsersService } from "../services/user.service.js";

export const createUser = async (req, res) => {
  const user = await createUserService(req.body);
  res.status(201).json(user);
};

export const getUsers = async (req, res) => {
  const users = await getUsersService();
  res.json(users);
};
