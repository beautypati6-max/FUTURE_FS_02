import mongoose from 'mongoose';
const note=new mongoose.Schema({text:{type:String,required:true,maxlength:1200},createdAt:{type:Date,default:Date.now}});
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:100},email:{type:String,required:true,lowercase:true,trim:true},source:{type:String,required:true,trim:true},status:{type:String,enum:['New','Contacted','Converted'],default:'New'},notes:[note]},{timestamps:true});
export default mongoose.model('Lead',schema);
