const Events = require('../models/eventModel')
 
exports.addEvent = async (req, res) => {
  console.log("Inside Add Event");
  console.log(req.payload); 

  const { title, description, date, startTime, endTime } = req.body;
  const createdBy = req.payload;

  try {
    const newEvent = new Events({
      title,
      description,
      date,
      startTime,
      endTime,
      createdBy
    });

    await newEvent.save();
    res.status(201).json({ message: "Event Added", newEvent });

  } catch (err) {
    res.status(500).json(err);
  }
};
exports.getEvents = async(req,res)=>{
console.log("inside get all events");
  try {
    
    const events = await Events.find();   
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({message:"Error in Finding Event",err});
  }
};
exports.deleteEvent=async(req,res)=>{
    console.log("inside Delete Event");
    console.log(req.params);
    const {id}=req.params
    try{
const deletedEvent = await Events.findByIdAndDelete({_id:id});
console.log(deletedEvent);
res.status(200).json({message:"Event Deleted",deletedEvent})
    }
   catch(err){
    res.status(500).json("Error"+err)
   } 
    
};
exports.updateEvent=async(req,res)=>{
  console.log(req.body);
  const { id } = req.params;
const { title, description, date, startTime, endTime } = req.body;
const email =req.payload
console.log(email);


try{
const eventData =await Events.findOneAndUpdate(  { _id: id }, 
      { title, description, date, startTime, endTime },
      { new: true })
// await eventData.save()
 res.status(200).json({message:"Admin Data updated Successfully"})
}
catch(err){
 res.status(500).json({message:"Error in Finding Users",err});
    
}
}