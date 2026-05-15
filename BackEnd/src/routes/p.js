exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
      let user = await UserModel.findOne({ email: email });
      if (!user) return res.send("User not found");
  
      const validatePassword = await bcrypt.compare(password, user.password);
      if (!validatePassword) {
        res.send("Invalid Credentials");
      }
      const payload = {
          user:{
            id : user.id
          },
      }
      jwt.sign(payload,process.env.ACCESS_TOKE_SECRET,
        { expiresIn: '1h' },
        (err, token) => {
            if (err) throw err;
            console.log("JWT Token:", token);
  
            res.json({ token });
        }
    );
    } catch (error) {
      console.log(error);
    }
  };
  
  //Login function
   const auth = async(req,res,next) => {
      const token = req.header('x-auth-token');
  
      if(!token) return res.send("Login First");
  
      try {
          const verify = jwt.decode(token,process.env.ACCESS_TOKEN_SECRET)   
          if (verify) {
              next();
          }
      } catch (error) {
          console.log(error);
      }
  }
  exports.test = async(req,res) => {
    try {
      res.send("Yessss boiiiii you are logged in");
    } catch (error) {
      console.log(error)
    }
  }
  //Test route
 router.get('/test', auth,test);
 
 exports.createUser = async (req, res) => {
    const { name, email, password } = req.body;
  
    const hashedPassword = await bcrypt.hash(password, 10);
  
    const newUser = {
      name: name,
      email: email,
      password: hashedPassword,
    };
  
    try {
      const user = await UserModel.create(newUser);
      res.status(201).send(user);
    } catch (error) {
      console.error(error);
      res.status(500).send({ error: "Failed to create user" });
    }
  };
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 const express = require('express');
const session = require('express-session');
const app = express();

// Set up session middleware
app.use(session({
  secret: 'your_secret_key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }  // Set to true if using HTTPS
}));

// Dummy login route for demonstration
app.post('/login', (req, res) => {
  // Authenticate user
  const { username, password } = req.body;

  // Assuming you have a function to validate user credentials
  const user = authenticate(username, password);

  if (user) {
    req.session.user = user;
    res.redirect('/dashboard');
  } else {
    res.redirect('/login');
  }
});








// Middleware functions
const authenticateUser = (req, res, next) => {
  if (req.session && req.session.user) {
    next();
  } else {
    res.redirect('/login');
  }
};

const checkAdminPrivilege = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    next();
  } else {
    res.redirect('/dashboard');
  }
};

// Protected routes
app.get('/dashboard', authenticateUser, (req, res) => {
  res.send('Welcome to the dashboard!');
});

app.get('/admin', authenticateUser, checkAdminPrivilege, (req, res) => {
  res.send('Welcome to the admin panel!');
});







// Dummy function to simulate user authentication
const authenticate = (username, password) => {
  // In a real application, you would query the database to validate user credentials
  if (username === 'user' && password === 'password') {
    return { username, role: 'user' };
  } else if (username === 'admin' && password === 'password') {
    return { username, role: 'admin' };
  } else {
    return null;
  }
};

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


*/





























/*const { Pool } = require('pg');

const pool = new Pool({
    user: "postgres",
    password: "Postgres",
    host: "localhost",
    port: 5432,
    database: "horse"
});

module.exports = pool;



const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const myhorse = require('./routes/p');
app.use('/h', myhorse);

const PORT = process.env.PORT || 2000;
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});




const express = require('express');
const router = express.Router(); // Create router instance
const pool = require('../pgs'); // Adjust the path as necessary

router.post("/", async (req, res) => {
    try {
        const { name, age } = req.body;
        const newh = await pool.query(
            "INSERT INTO person (name, age) VALUES($1, $2) RETURNING *", 
            [name, age]
        );
        res.json(newh.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});


router.get("/", async (req, res) => {
    try {
        const allh = await pool.query("SELECT * FROM person");
        res.json(allh.rows);
    } catch (err) {
        console.error(err.message);
    }
});

router.get("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const h = await pool.query("SELECT * FROM person WHERE id=$1", [id]);
        res.json(h.rows[0]);
    } catch (err) {
        console.error(err.message);
    }
});

router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { name, age } = req.body;
    try {
        const updateh = await pool.query(
            "UPDATE person SET name=$1, age=$2 WHERE id=$3", 
            [name, age, id]
        );
        res.json("Person was updated");
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});


router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const deleteh = await pool.query("DELETE FROM person WHERE id=$1", [id]);
        res.json("Person was deleted");
    } catch (err) {
        console.error(err.message);
    }
});

module.exports = router;


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CRUD Operations</title>
</head>
<body>
    <h1>CRUD Operations</h1>

    <h2>Get All Persons</h2>
    <button onclick="getAllPersons()">Get All</button>
    <pre id="allPersons"></pre>

    <h2>Get Person By ID</h2>
    <input type="number" id="personId" placeholder="Enter ID">
    <button onclick="getPersonById()">Get By ID</button>
    <pre id="personById"></pre>

    <h2>Create Person</h2>
    <input type="text" id="newPersonName" placeholder="Enter Name">
    <input type="number" id="newPersonAge" placeholder="Enter Age">
    <button onclick="createPerson()">Create</button>
    <pre id="createdPerson"></pre>

    <h2>Update Person</h2>
    <input type="number" id="updatePersonId" placeholder="Enter ID">
    <input type="text" id="updatePersonName" placeholder="Enter New Name">
    <input type="number" id="updatePersonAge" placeholder="Enter New Age">
    <button onclick="updatePerson()">Update</button>
    <pre id="updatedPerson"></pre>
    

    <h2>Delete Person</h2>
    <input type="number" id="deletePersonId" placeholder="Enter ID">
    <button onclick="deletePerson()">Delete</button>
    <pre id="deletedPerson"></pre>

    <script src="app.js"></script>
</body>
</html>



const baseUrl = 'http://localhost:2000/h';

async function getAllPersons() {
    try {
        const response = await fetch(baseUrl);
        const data = await response.json();
        document.getElementById('allPersons').textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        console.error('Error fetching all persons:', error);
    }
}

async function getPersonById() {
    const id = document.getElementById('personId').value;
    if (!id) {
        alert('Please enter an ID');
        return;
    }
    try {
        const response = await fetch(`${baseUrl}/${id}`);
        const data = await response.json();
        document.getElementById('personById').textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        console.error('Error fetching person by ID:', error);
    }
}

async function createPerson() {
    const name = document.getElementById('newPersonName').value;
    const age = document.getElementById('newPersonAge').value;
    if (!name || !age) {
        alert('Please enter both name and age');
        return;
    }
    try {
        const response = await fetch(baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, age })
        });
        const data = await response.json();
        document.getElementById('createdPerson').textContent = JSON.stringify(data, null, 2);
    } catch (error) {
        console.error('Error creating person:', error);
    }
}


async function updatePerson() {
    const id = document.getElementById('updatePersonId').value;
    const name = document.getElementById('updatePersonName').value;
    const age = document.getElementById('updatePersonAge').value;
    if (!id || !name || !age) {
        alert('Please enter ID, name, and age');
        return;
    }
    try {
        const response = await fetch(`${baseUrl}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, age })
        });
        const data = await response.json();
        document.getElementById('updatedPerson').textContent = data;
    } catch (error) {
        console.error('Error updating person:', error);
    }
}

async function deletePerson() {
    const id = document.getElementById('deletePersonId').value;
    if (!id) {
        alert('Please enter an ID');
        return;
    }
    try {
        const response = await fetch(`${baseUrl}/${id}`, {
            method: 'DELETE'
        });
        const data = await response.json();
        document.getElementById('deletedPerson').textContent = data;
    } catch (error) {
        console.error('Error deleting person:', error);
    }
}
*/