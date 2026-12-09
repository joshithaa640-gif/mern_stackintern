function validateSchema(req,res,next) {

    const {name, email, department, age, password}=req.body
    const studentAge= Number(age);
    if (typeof name !=="string" || typeof email !=="string" || typeof department !=="string" ||age ===undefined || age === "number" )
    {
        return res.json({message:"Invalid Input"})
    }

    if(name.trim()=="" || email.trim()=="" || department.trim()=="" || age<18 || age>50 )
    {
        return res.json({message:"Invalid Input"})
    }

    req.body.age = studentAge;
    next()
    
}

export default validateSchema