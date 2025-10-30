require('dotenv').config();



const express = require('express');
const app = express();
app.use(express.json());

let data = [
    { id: 1, name: "Raman", address: "Maker" },
    { id: 2, name: "Rishu", address: "Sonho" },
    { id: 3, name: "Ahmadi", address: "Patrahi Naliya" },
    { id: 4, name: "Guddu", address: "Luchhi" },
    { id: 5, name: "Rauki", address: "ShobheTola" },
    { id: 6, name: "Anjali", address: "Nandan Patna" }
];

app.get('/users', (request, response) => {
    response.json(data);

});

app.post('/users-send', (request, response) => {
    let newData = request.body;
    data.push(newData);
    response.json({
        message: "data added successfully",
        newData: { id: newData.id, name: newData.name, address: newData.address }
    });
});

app.delete('/users-delete/:id', (request, response) => {

    const id = parseInt(request.params.id);
    const user = data.find(u => u.id === id);
    if (user) {
        data = data.filter(u => u.id !== id);
        response.json({
            message: "Data deleted successfully",
            user: user,

        });
    }
    else {
        response.json({
            message: "user not found"
        });
    }
}
);



app.patch('/user-update/:id', (request, response) => {

    const id = parseInt(request.params.id);
    const { name, address } = request.body;

    const user = data.find(u => u.id === id);
    if (user) {

        if (name) user.name = name;
        if (address) user.address = address;

        response.json({
            message: "Data updated successfully",
            user: user,

        });
    }
    else {
        response.json({
            message: "user not found"
        });
    }
}
);
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}/users`);
});

