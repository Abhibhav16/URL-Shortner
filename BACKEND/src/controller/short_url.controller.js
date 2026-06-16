import { getShortUrl, deleteShortUrlDao } from "../dao/short_url.js"
import { createShortUrlWithoutUser, createShortUrlWithUser } from "../services/short_url.service.js"
import wrapAsync from "../utils/tryCatchWrapper.js"
import { NotFoundError } from "../utils/errorHandler.js"

export const createShortUrl = wrapAsync(async (req,res)=>{
    const data = req.body
    let shortUrl
    if(req.user){
        shortUrl = await createShortUrlWithUser(data.url,req.user._id,data.slug)
    }else{  
        shortUrl = await createShortUrlWithoutUser(data.url)
    }
    res.status(200).json({shortUrl : `${process.env.APP_URL}/${shortUrl}`})
})


export const redirectFromShortUrl = wrapAsync(async (req,res)=>{
    const {id} = req.params
    const url = await getShortUrl(id)
    if(!url) throw new NotFoundError("Short URL not found")
    res.redirect(url.full_url)
})

export const deleteShortUrl = wrapAsync(async (req,res)=>{
    const {id} = req.params
    const userId = req.user._id
    const deletedUrl = await deleteShortUrlDao(id, userId)
    if(!deletedUrl) throw new NotFoundError("Short URL not found or you are not authorized to delete it")
    res.status(200).json({message:"success"})
})