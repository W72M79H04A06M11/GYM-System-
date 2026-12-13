// ===== Data =====
let members = [
    { name: "Abdelrahman", id: 1001, age: 20, phone: "0123112554", subscription: "Three months", attendance: 0, attendanceDates: [] },
    { name: "Badawy",      id: 1002, age: 23, phone: "0131224322", subscription: "six months",   attendance: 0, attendanceDates: [] },
    { name: "Mo Ananii",   id: 1003, age: 21, phone: "0131233423", subscription: "yearly",       attendance: 0, attendanceDates: [] }
]

let editingID = null

// ===== Helpers =====
function get(id) { return document.getElementById(id) }

function show(id, text, ok) {
    const box = get(id)
    box.textContent = text
    box.className = "result " + (ok ? "ok" : "bad")
}

// ===== Sidebar views =====
const navButtons = document.querySelectorAll(".nav")
for (let i = 0; i < navButtons.length; i++) {
    navButtons[i].addEventListener("click", function () {
        for (let j = 0; j < navButtons.length; j++) {
            navButtons[j].classList.remove("active")
            get("view-" + navButtons[j].dataset.view).classList.add("hidden")
        }
        this.classList.add("active")
        get("view-" + this.dataset.view).classList.remove("hidden")
    })
}

// ===== Show members =====
function showMembers() {
    const body = get("membersBody")
    body.innerHTML = ""
    get("count").textContent = members.length + " registered"

    if (members.length === 0) {
        body.innerHTML = '<tr><td colspan="7" class="empty">No members</td></tr>'
        return
    }

    for (let i = 0; i < members.length; i++) {
        const m = members[i]
        const row = document.createElement("tr")
        const cells = [m.name, m.id, m.age, m.phone, m.subscription, m.attendance]
        for (let j = 0; j < cells.length; j++) {
            const td = document.createElement("td")
            td.textContent = cells[j]
            row.appendChild(td)
        }

        const act = document.createElement("td")
        act.className = "actions"

        const editBtn = document.createElement("button")
        editBtn.className = "btn edit"
        editBtn.textContent = "Edit"
        editBtn.addEventListener("click", function () { openForm(m.id) })

        const delBtn = document.createElement("button")
        delBtn.className = "btn del"
        delBtn.textContent = "Delete"
        delBtn.addEventListener("click", function () { deleteMember(m.id) })

        act.appendChild(editBtn)
        act.appendChild(delBtn)
        row.appendChild(act)
        body.appendChild(row)
    }
}

// ===== Add / Edit dialog =====
function openForm(id) {
    editingID = id
    get("formError").textContent = ""
    get("memberForm").reset()
    get("modalTitle").textContent = id === null ? "Add member" : "Edit member"

    if (id !== null) {
        for (let i = 0; i < members.length; i++) {
            if (members[i].id === id) {
                get("fName").value = members[i].name
                get("fID").value = members[i].id
                get("fAge").value = members[i].age
                get("fPhone").value = members[i].phone
                get("fSub").value = members[i].subscription
            }
        }
    }
    get("overlay").classList.remove("hidden")
    get("fName").focus()
}

function closeForm() {
    get("overlay").classList.add("hidden")
}

get("openAdd").addEventListener("click", function () { openForm(null) })
get("cancel").addEventListener("click", closeForm)

get("memberForm").addEventListener("submit", function (e) {
    e.preventDefault()
    const name = get("fName").value.trim()
    const id = Number(get("fID").value)
    const age = Number(get("fAge").value)
    const phone = get("fPhone").value.trim()
    const subscription = get("fSub").value.trim()

    for (let i = 0; i < members.length; i++) {
        if (members[i].id === id && members[i].id !== editingID) {
            get("formError").textContent = "This ID already exists"
            return
        }
    }

    if (editingID === null) {
        members.push({ name: name, id: id, age: age, phone: phone, subscription: subscription, attendance: 0, attendanceDates: [] })
    } else {
        for (let i = 0; i < members.length; i++) {
            if (members[i].id === editingID) {
                members[i].name = name
                members[i].id = id
                members[i].age = age
                members[i].phone = phone
                members[i].subscription = subscription
            }
        }
    }
    closeForm()
    showMembers()
})

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeForm()
})

// ===== Delete =====
function deleteMember(id) {
    for (let i = 0; i < members.length; i++) {
        if (members[i].id === id) {
            if (confirm("Delete " + members[i].name + " ?")) {
                members.splice(i, 1)
                showMembers()
            }
            break
        }
    }
}

// ===== Search by ID =====
get("searchForm").addEventListener("submit", function (e) {
    e.preventDefault()
    const searchID = Number(get("searchID").value)
    let found = false
    for (let i = 0; i < members.length; i++) {
        if (members[i].id === searchID) {
            const m = members[i]
            show("searchResult",
                "Name: " + m.name + " | ID: " + m.id + " | Age: " + m.age +
                " | Phone: " + m.phone + " | Subscription: " + m.subscription +
                " | Visits: " + m.attendance, true)
            found = true
            break
        }
    }
    if (found === false) show("searchResult", "Member not found", false)
})

// ===== Attendance =====
get("attendanceForm").addEventListener("submit", function (e) {
    e.preventDefault()
    const name = get("attendanceName").value.trim()
    let found = false
    for (let i = 0; i < members.length; i++) {
        if (members[i].name === name) {
            members[i].attendance++
            members[i].attendanceDates.push(new Date().toLocaleDateString())
            show("attendanceResult", members[i].name + " - visits: " + members[i].attendance, true)
            found = true
            break
        }
    }
    if (found === false) show("attendanceResult", "Member not found", false)
    else { this.reset(); showMembers() }
})

// ===== Subscription =====
get("checkForm").addEventListener("submit", function (e) {
    e.preventDefault()
    const name = get("checkName").value.trim()
    const attendaceDate = new Date(get("checkDate").value)
    const today = new Date()
    let found = false
    for (let i = 0; i < members.length; i++) {
        if (members[i].name === name) {
            found = true
            if (attendaceDate.toDateString() !== today.toDateString()) {
                show("checkResult", "Canceled", false)
            } else {
                show("checkResult", "Active", true)
            }
        }
    }
    if (found === false) show("checkResult", "Member not found", false)
})

// ===== Start =====
showMembers()