const prompt = require("prompt-sync")();

let members = [
    {
        name: "Abdelrahman",
        id: 1001,
        age: 20,
        phone: "0123112554",
        subscription: "Three months",
        attendance: 0,
        attendanceDates: []
    },
    {
        name: "Badawy",
        id: 1002,
        age: 23,
        phone: "0131224322",
        subscription: "six months",
        attendance: 0,
        attendanceDates: []
    },
    {
        name: "Mo Ananii",
        id: 1003,
        age: 21,
        phone: "0131233423",
        subscription: "yearly",
        attendance: 0,
        attendanceDates: []
    }
]

let running = true

while (running) {
    console.log("===== GYM SYSTEM =====")
    console.log("1) Show members")
    console.log("2) Search by ID")
    console.log("3) Take attendance")
    console.log("4) Save attendance date")
    console.log("5) Check subscription")
    console.log("6) Add member")
    console.log("7) Delete member")
    console.log("8) Edit member")
    console.log("0) Exit")

    let choice = prompt("Choose : ")

    switch (choice) {

        case "1": {
            for (let i = 0; i < members.length; i++) {
                console.log("The name: ", members[i].name)
                console.log("The id: ", members[i].id)
                console.log("The age: ", members[i].age)
                console.log("The phone: ", members[i].phone)
                console.log("The subcription: ", members[i].subscription)
                console.log('-------------------')
            }
            break
        }

        case "2": {
            let searchID = Number(prompt('Enter Member ID : '))
            let found = false
            for (let i = 0; i < members.length; i++) {
                if (members[i].id === searchID) {
                    console.log(members[i].id)
                    found = true
                    break
                }
            }
            if (found === false) {
                console.log('member not found')
            }
            break
        }

        case "3": {
            let takeAttendance = prompt("name : ")
            let find = false
            for (let i = 0; i < members.length; i++) {
                if (members[i].name === takeAttendance) {
                    members[i].attendance++
                    console.log(members[i].attendance)
                    find = true
                    break
                }
            }
            if (find === false) {
                console.log("not found")
            }
            break
        }

        case "4": {
            let Name_Dates = prompt("The Name: ")
            let finde = false
            for (let i = 0; i < members.length; i++) {
                if (members[i].name === Name_Dates) {
                    members[i].attendanceDates.push(new Date())
                    console.log("The Date: ", members[i].attendanceDates)
                    finde = true
                }
            }
            if (finde === false) {
                console.log("not found")
            }
            break
        }

        case "5": {
            const Name = prompt("Enter the name : ")
            const dataInput = prompt("The last attendance Date (YYYY-MM-DD) : ")
            const attendaceDate = new Date(dataInput)
            const today = new Date()
            let foundd = false
            for (let i = 0; i < members.length; i++) {
                if (members[i].name === Name) {
                    foundd = true
                    if (attendaceDate.toDateString() !== today.toDateString()) {
                        console.log("Canceled")
                    } else {
                        console.log("Active")
                    }
                }
            }
            if (foundd === false) {
                console.log("not found")
            }
            break
        }

        case "6": {
            const name = prompt("Enter the name : ")
            const id = Number(prompt("Enter the ID : "))
            const age = Number(prompt("Enter the age : "))
            const phone = prompt("Enter the mobile telephone : ")
            const subscription = prompt("Enter the subscription : ")

            members.push({
                name: name,
                age: age,
                id: id,
                phone: phone,
                subscription: subscription,
                attendance: 0,
                attendanceDates: []
            })

            console.log("Member added")
            break
        }

        case "7": {
            let ID = Number(prompt("Enter the id : "))
            let found = false
            for (let i = 0; i < members.length; i++) {
                if (members[i].id === ID) {
                    members.splice(i, 1)
                    found = true
                    console.log("Member deleted")
                    break
                }
            }
            if (found === false) {
                console.log("not found")
            }
            break
        }

        case "8": {
            let editID = Number(prompt("Enter the id : "))
            let found = false
            for (let i = 0; i < members.length; i++) {
                if (members[i].id === editID) {
                    found = true
                    members[i].age = Number(prompt("Enter the new age : "))
                    members[i].phone = prompt("Enter the new telephone number : ")
                    members[i].subscription = prompt("Enter the new subscription : ")
                    console.log("Member updated")
                    break
                }
            }
            if (found === false) {
                console.log("not found")
            }
            break
        }

        case "0": {
            running = false
            break
        }

        default: {
            console.log("Invalid choice")
        }
    }
}