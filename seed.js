const { dbConnection, userModel, taskModel } = require('./model');


async function seed() {
    await dbConnection.sync({
        force: true
    })

    const divya = await userModel.create({
        name: "Divya Pulami",
        email: "divyapulami77@gmail.com",
        password: "Ilovetoeat",
    });

    await taskModel.create ({title: "Finish Assignment", status: "todo", priority: 1, userid: divya.id});
    await taskModel.create ({title: "Finish Jogging", status: "todo", priority: 3, userid: divya.id});
    await taskModel.create ({title: "Finish Dancing", status: "todo", priority: 2, userid: divya.id});

    console.log("Seeded!");
    await dbConnection.close();
}

seed();



