//Used AI to provide a suggestion on if I should console log all of my errors
require("dotenv").config({
    path: require("path").resolve(__dirname, ".env")
});
const { createClient } = require("@supabase/supabase-js");
const express = require("express");
const app = express();
const path = require("path");

let savedHouseholdID = ""

app.use(express.json());

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

const PORT = 3000;
//check household memebership
async function checkMembership(userID, householdID) {
    const { data, error } = await supabase
        .from("members")
        .select("*")
        .eq("user_id", userID)
        .eq("householdID", householdID)
        .maybeSingle();
    if (error) {
        console.log(error);
        return false;
    }
    return data !== null;
}
//Serve static frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/dashboard", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/dashboard.html"));
});

//creates household
app.post("/api/household", async (req, res) => {
    const { householdName, username } = req.body || {};

    if (typeof householdName !== "string" || householdName.trim().length === 0) {
        return res.status(400).json({
            error: "Household name must be a non-empty string."
        });
    }
    if (householdName.trim().length > 250) {
        return res.status(400).json({ error: "Household name must be at most 250 characters." });
    }
    if (typeof username !== "string" || username.trim().length ===0) {
        return res.status(400).json({
            error: "Username must be a non-empty string."
        });
    }
        //genertate household code
    if (householdName.trim().length < 2) {
        return res.status(400).json({
            error: "Household name must be at least 2 characters long."
        });
    }
    if (typeof username !== "string" || username.trim().length === 0) {
        return res.status(400).json({
            error: "Username must be a non-empty string."
        });
    }
    const householdCode = Math.random()
        .toString(36)
        .substring(2, 9)
        .toUpperCase();
        //insert household
    const { data: householdData, error: householdError } = await supabase
        .from("Household")
        .insert([
            {
                name: householdName.trim(),
                householdCode: householdCode.trim()
            }
        ])
        .select();

    if (householdError) {
        console.log(householdError);
        return res.status(500).json({ error: "This server failed the connection between node express and Supabase" });
    }
    //insert user
    //Used ai to understand and implement the destructuring of the objects 
    const { data: userData, error: userError } = await supabase
        .from("User")
        .insert([
            {
                name: username.trim(),
            }
        ])
        .select();

    if (userError) {
        console.log(userError);
        return res.status(500).json({ error: "This server failed the connection between node express and Supabase" });
    }
    //insert member

    const { data: memberData, error: memberError } = await supabase
        .from("members")
        .insert([
            {
                user_id: userData[0].user_id,
                householdID: householdData[0].householdID
            }
        ])
        .select();

    if (memberError) {
        console.log(memberError);
        return res.status(500).json({ error: "This server failed the connection between node express and Supabase" });
    }

    savedHouseholdID = householdData[0].householdID;

    console.log(householdData[0], userData[0], memberData[0]);
    return res.status(201).json({ Household: householdData[0], User: userData[0], members: memberData[0] });
});

 //join existing household
app.post("/api/household/join", async (req, res) => {
    const { householdCode, username } = req.body || {};

    if (typeof householdCode !== "string" || householdCode.trim().length === 0) {
        return res.status(400).json({
            error: "Household code must be a non-empty string."
        });
    }

    if (typeof username !== "string" || username.trim().length === 0) {
        return res.status(400).json({
            error: "Username must be a non-empty string."
        });
    }

    // Look up household code
    const { data: householdCodeData, error: householdCodeError } = await supabase
        .from("Household")
        .select()
        .eq("householdCode", householdCode.trim());

    if (householdCodeError) {
        console.log(householdCodeError);
        return res.status(500).json({
            error: "This server failed the connection between node express and Supabase"
        });
    }

    if (!householdCodeData || householdCodeData.length === 0) {
        return res.status(404).json({
            error: "Household code doesn't exist"
        });
    }

    // Insert user
    const { data: userData, error: userError } = await supabase
        .from("User")
        .insert([
            {
                name: username.trim()
            }
        ])
        .select();

    if (userError) {
        console.log(userError);
        return res.status(500).json({
            error: "This server failed the connection between node express and Supabase"
        });
    }

    // Insert member
    const { data: memberData, error: memberError } = await supabase
        .from("members")
        .insert([
            {
                user_id: userData[0].user_id,
                householdID: householdCodeData[0].householdID
            }
        ])
        .select();

    if (memberError) {
        console.log(memberError);
        return res.status(500).json({
            error: "This server failed the connection between node express and Supabase"
        });
    }

    res.status(201).json({
        Household: householdCodeData[0],
        User: userData[0],
        members: memberData[0]
    });

    savedHouseholdID = householdCodeData[0].householdID;

    console.log(householdCodeData[0], userData[0], memberData[0]);
});

app.post("/api/household/chore", async (req, res) => {
    const { choreTitle, householdID } = req.body || {};

    if (typeof choreTitle !== "string" || choreTitle.trim().length === 0) {
        return res.status(400).json({
            error: "Chore title must be a non-empty string."
        });
    }

    if (choreTitle.trim().length > 50) {
        return res.status(400).json({
            error: "Chore title must be a string with at most 50 characters."
        });
    }

    if (!householdID) {
        return res.status(400).json({
            error: "Household ID is required."
        });
    }

    const { data: choreData, error: choreError } = await supabase
        .from("Chore")
        .insert([
            {
                title: choreTitle.trim(),
                householdid: householdID
            }
        ])
        .select();

    if (choreError) {
        console.log(choreError);
        return res.status(500).json({
            error: "This server failed the connection between node express and Supabase"
        });
    }

    res.status(201).json({ Chore: choreData[0] });
    console.log(choreData[0]);
});

app.get("/api/household/:householdID/:userID", async (req, res) => {
    const { householdID, userID } = req.params;

    //check if user belongs to the household
    const isMember = await checkMembership(userID, householdID);

    if(!isMember) {
        return res.status(403).json({ error: "Access denied. User does not belong to this household." });
    }

    const { data, error } = await supabase
        .from("Household")
        .select("*")
        .eq("householdID", householdID)
        .maybeSingle();

    if (error) {
        console.log(error);
        return res.status(500).json({ error: "This server failed the connection between node express and Supabase"});
    }
    
    if (!data) {
        return res.status(404).json({ error: "Household not found." });
    }
    return res.status(200).json(data);
});

app.delete("/api/household/households", async (req, res) => {
    const { householdCode } = req.body || {};
    console.log("server " + householdCode)
    const { data: householdData, error: householdError } = await supabase
        .from('Household')
        .delete()
        .eq('householdCode', householdCode.trim())
        .select();
    
    if (householdError) {
        console.log(householdError);
        return res.status(500).json({ error: "This server failed the connection between node express and Supabase" });
    }
    if (householdData.length == 0) {
        return res.status(404).json({ error: "Household doesn't exist" });
    }
    console.log(householdData[0]);
    return res.status(200).json({ Household: householdData[0] });
});

//delete a chore from the household
app.delete("/api/household/chore/:choreid", async (req, res) => {
    const { choreid } = req.params;
    const { householdID, userID } = req.body || {};

    //check all required info was provided
    if (!choreid || !householdID || !userID) {
        return res.status(400).json({ error: "Missing required information." });
    }
    //check if user belongs to the household
    const isMember = await checkMembership(userID, householdID);

    if(!isMember) {
        return res.status(403).json({ error: "Access denied. User does not belong to this household." });
    }

    //delete the chore using the choreID and householdID
    const { data, error} = await supabase
        .from("Chore")
        .delete()
        .eq("choreid", choreid)
        .eq("householdid", householdID)
        .select();
    if (error) {
        console.log(error);
        return res.status(500).json({ error: "Failed to delete chore" });
    }
    //check if matching chore is found
    if (!data || data.length === 0) {
        return res.status(404).json({ error: "Chore not found." });
    }
    return res.status(200).json({ Chore: data[0] });
});

// Mark chore as complete
app.put("/api/household/chore/:choreid/complete", async (req, res) => {
    const { choreid } = req.params;
    const { householdID, userID } = req.body || {};

    if (!choreid || !householdID || !userID) {
        return res.status(400).json({
            error: "Missing required information."
        });
    }

    const isMember = await checkMembership(userID, householdID);

    if (!isMember) {
        return res.status(403).json({
            error: "Access denied."
        });
    }

    // Update chore
    const { data, error } = await supabase
        .from("Chore")
        .update({
            completed: true
        })
        .eq("choreid", choreid)
        .eq("householdid", householdID)
        .eq("completed", false)
        .select()
        .maybeSingle();

    if (error) {
        console.log(error);
        return res.status(500).json({
            error: "Could not complete chore."
        });
    }

    if (!data) {
        return res.status(404).json({
            error: "Chore not found or already completed."
        });
    }

    return res.status(200).json({
        message: "Chore completed successfully.",
        Chore: data
    });
});


//get all chores for one household
app.get("/api/chores", async (req, res) => {
    const { householdID, userID } = req.query;

    if (!householdID || !userID) {
        return res.status(401).json({ error: "Missing required information." });
    }
    const isMember = await checkMembership(userID, householdID);
    
    if(!isMember) {
        return res.status(403).json({ error: "Access denied. User does not belong to this household." });
    }
    const { data, error } = await supabase
        .from("Chore")
        .select("*")
        .eq("householdid", householdID);
    
    if (error) {
        console.log(error);
        return res.status(500).json({ error: "This server failed the connection between node express and Supabase" });
    }
    return res.status(200).json({ chores: data });
});

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}
module.exports = app;
