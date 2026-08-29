const getareabypincode = async (req, res) => {
    const { pincode } = req.params;
    if (!pincode) {
        return res.status(400).json({ error: "Pincode is required" });
    }
    const data = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
    const result = await data.json();
    if (result[0].Status === "Error") {
        return res.status(404).json({ error: "Invalid Pincode" });
    }

    const finalResult = result[0].PostOffice.filter((item) => {
        const district = item.District.toLowerCase();

        return district === "bangalore" || district === "bengaluru";
    });
    return res.status(200).json({ area: finalResult });
}

module.exports = { getareabypincode };