import Users from '../models/Users.js'

const createUser = async (data) => {
return await Users.create(data)

};

export default { createUser }