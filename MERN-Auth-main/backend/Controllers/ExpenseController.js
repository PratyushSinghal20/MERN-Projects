const UserModel = require("../Models/User")

const addExpenses = async (req,res) => {
    const body = req.body;
    const { _id } = req.user;
    console.log(body)
    try{
       const userData = await UserModel.findByIdAndUpdate(
            id,
            {
                $push : {expenses : body}
            },
        {new : true}
    );
    return res.status(200).json({
        message : 'expense',
        success : true,
        data : userData?.expenses
    })
    }

    catch(err) {
        return res.status(500).json({
            message : "something went wrong",error : err,
            success : false
        })
    }
}

const fetchExpenses = async (req,res) => {
    const body = req.body;
    const { _id } = req.user;
    console.log(body)
    try{
       const userData = await UserModel.findById(_id).select('expenses')
    return res.status(200).json({
        message : 'expense fetched ',
        success : true,
        data : userData?.expenses
    })
    }

    catch(err) {
        return res.status(500).json({
            message : "something went wrong",error : err,
            success : false
        })
    }
}


const deleteExpenses =  async(req,res) =>  {
    
    const { _id } = req.user;
    const { expenseId } = req.params
    try{
       const userData = await UserModel.findByIdAndUpdate(
            id,
            {
                $pull : {expenses : {_id : expenseId}}
            },
        {new : true}
    );
    return res.status(200).json({
        message : 'expense',
        success : true,
        data : userData?.expenses
    })
    }

    catch(err) {
        return res.status(500).json({
            message : "something went wrong",error : err,
            success : false
        })
    }
}


module.exports = {
    addExpenses,
    fetchExpenses,
    deleteExpenses
}

