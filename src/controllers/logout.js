const logoutCOntroller={};

logoutCOntroller.logout = async (req,res) =>{

    res.clearCookie("authcoookie")
    return res.status(200).json ({message:"sign out"});
};

export default logoutCOntroller;