import Note from "../models/Note.js";

export const getAllNotes = async (req, res) => {
    try{
        
        const notes=await Note.find().sort({createdAt:-1});
        res.status(200).json(notes);
    }
    catch(error){
        console.error("Error in getting notes",error);
        res.status(500).json({message:"Internal server error"});
    }
}

export const getNoteById = async (req,res)=>{
    try {
        const note=await Note.findById(req.params.id);
        if(!note) return res.status(404).json({message:"The id is not valid"});

        res.status(200).json(note);

    } catch (error) {
        console.error("Error in getting all the notes",error);
        res.status(500).json({message:"Internal error"});
        
    }
}
export const createNote = async (req, res) => {
   try{
    const {title,content}=req.body;
    const newNote=new Note({title,content});

    const savedNote=await newNote.save();
    res.status(201).json({savedNote});
   }
   catch(error){
     console.error("Error in creating notes",error);
        res.status(500).json({message:"Internal server error"});

   }
}
export const updateNote = async (req, res) => {
    try {
        const{title,content}=req.body;
        const updatedNote=await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true});
        if(!updatedNote) return res.status(404).json({message:"The given id is not valid"});

        res.status(200).json({updatedNote});
    } catch (error) {
        console.error("Error in updating notes",error);
        res.status(500).json({message:"Internal server error"});
    }
}
export const deleteNote = async (req, res) => {
  try {
    const delNote = await Note.findByIdAndDelete(req.params.id);

    if (!delNote) {
      return res.status(404).json({ message: "The given id is not valid" });
    }

    return res.status(200).json({ message: "Note deleted successfully", delNote });
  } catch (error) {
    console.error("Error in deleting note:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
