import wrapAsync from "../utils/tryCatchWrapper.js"
import { getAllUserUrlsDao, updateUserAvatarDao } from "../dao/user.dao.js"
import { NotFoundError } from "../utils/errorHandler.js"

export const getAllUserUrls = wrapAsync(async (req, res) => {
    const {_id} = req.user
    const urls = await getAllUserUrlsDao(_id)
    res.status(200).json({message:"success",urls})
})

export const updateUserAvatar = wrapAsync(async (req, res) => {
    const { _id } = req.user
    const { avatar } = req.body
    const updatedUser = await updateUserAvatarDao(_id, avatar)
    if (!updatedUser) throw new NotFoundError("User not found")
    res.status(200).json({ message: "success", user: updatedUser })
})