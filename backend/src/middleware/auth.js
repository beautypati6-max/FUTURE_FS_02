import jwt from 'jsonwebtoken';
export function auth(req,res,next){const h=req.headers.authorization||'';try{if(!h.startsWith('Bearer '))throw Error();req.adminId=jwt.verify(h.slice(7),process.env.JWT_SECRET).sub;next();}catch{return res.status(401).json({message:'Please sign in again.'});}}
