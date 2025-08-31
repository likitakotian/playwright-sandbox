
import Network from '../utils/network';
import { userResponseSchema } from '../models/responses/userResponseSchema';

export async function getUser(userId: number) {
  const user = Network.get(`/users/${userId}`, userResponseSchema)
    return user;
}
