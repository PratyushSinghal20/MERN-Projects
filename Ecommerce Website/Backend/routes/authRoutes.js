const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUsers } = require('../controllers/authController');
const { protect} = require('../middleware/authMiddleware');  
const { admin } = require('../middleware/adminMiddleware')

router.post('/register', registerUser);
router.post('/login', loginUser);

router.post('/verify-otp', async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.otp !== otp) {
            return res.status(400).json({
                message: "Invalid OTP"
            });
        }

        user.verified = true;
        user.otp = undefined;

        await user.save();

        res.status(200).json({
            message: "OTP verified successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

router.get("/users", protect, admin, getUsers);



module.exports = router;