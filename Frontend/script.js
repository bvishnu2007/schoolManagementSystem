
const API_URL = "http://localhost:9090";

const busForm = document.getElementById("busForm");
const busTable = document.getElementById("busTable");
const message = document.getElementById("message");

let editingBusId = null;

// LOAD ALL BUSES
async function loadBuses() {
    try {
        const response = await fetch(`${API_URL}/display`);

        if (!response.ok) {
            throw new Error("Unable to load buses");
        }

        const buses = await response.json();

        displayBuses(buses);

        message.textContent = "Bus details loaded successfully";
        message.style.color = "green";

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}

// DISPLAY BUSES IN TABLE
function displayBuses(buses) {

    busTable.innerHTML = "";

    if (!buses || buses.length === 0) {
        busTable.innerHTML =
            '<tr><td colspan="10">No buses found</td></tr>';
        return;
    }

    buses.forEach(bus => {

        const row = document.createElement("tr");

        const values = [
            bus.busId,
            bus.busNumber,
            bus.registrationNumber,
            bus.driverName,
            bus.driverPhone,
            bus.routeName,
            bus.seatingCapacity,
            bus.fuelType,
            bus.busStatus
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => {
            editBus(bus.busId);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deleteBus(bus.busId);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        busTable.appendChild(row);
    });
}

// ADD OR UPDATE BUS
busForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const bus = {
        busNumber: document.getElementById("busNumber").value,
        registrationNumber: document.getElementById("registrationNumber").value,
        driverName: document.getElementById("driverName").value,
        driverPhone: document.getElementById("driverPhone").value,
        routeName: document.getElementById("routeName").value,
        seatingCapacity: Number(document.getElementById("seatingCapacity").value),
        fuelType: document.getElementById("fuelType").value,
        busStatus: document.getElementById("busStatus").value
    };

    try {

        let url = `${API_URL}/add`;
        let method = "POST";

        if (editingBusId !== null) {
            url = `${API_URL}/update/${editingBusId}`;
            method = "PUT";
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(bus)
        });

        if (!response.ok) {
            throw new Error("Unable to save bus details");
        }

        message.textContent = editingBusId !== null
            ? "Bus updated successfully"
            : "Bus added successfully";

        message.style.color = "green";

        resetForm();
        loadBuses();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});

// SEARCH BUS BY ID
async function searchBus() {

    const id = document.getElementById("searchId").value;

    if (!id) {
        message.textContent = "Please enter Bus ID";
        message.style.color = "red";
        return;
    }

    try {

        const response = await fetch(`${API_URL}/display/${id}`);

        if (!response.ok) {
            throw new Error("Bus not found");
        }

        const bus = await response.json();

        displayBuses([bus]);

        message.textContent = "Bus found successfully";
        message.style.color = "green";

    } catch (error) {
        busTable.innerHTML =
            '<tr><td colspan="10">Bus not found</td></tr>';

        message.textContent = error.message;
        message.style.color = "red";
    }
}

// EDIT BUS
async function editBus(id) {

    try {

        const response = await fetch(`${API_URL}/display/${id}`);

        if (!response.ok) {
            throw new Error("Bus not found");
        }

        const bus = await response.json();

        editingBusId = id;

        document.getElementById("busId").value = bus.busId;
        document.getElementById("busNumber").value = bus.busNumber;
        document.getElementById("registrationNumber").value = bus.registrationNumber;
        document.getElementById("driverName").value = bus.driverName;
        document.getElementById("driverPhone").value = bus.driverPhone;
        document.getElementById("routeName").value = bus.routeName;
        document.getElementById("seatingCapacity").value = bus.seatingCapacity;
        document.getElementById("fuelType").value = bus.fuelType;
        document.getElementById("busStatus").value = bus.busStatus;

        document.getElementById("formTitle").textContent = "Update Bus";
        document.getElementById("submitBtn").textContent = "Update Bus";

        document.getElementById("busForm").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}

// DELETE BUS
async function deleteBus(id) {

    if (!confirm("Are you sure you want to delete this bus?")) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/delete/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete bus");
        }

        message.textContent = "Bus deleted successfully";
        message.style.color = "green";

        if (editingBusId === id) {
            resetForm();
        }

        loadBuses();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
}

// RESET FORM
function resetForm() {

    busForm.reset();

    editingBusId = null;

    document.getElementById("busId").value = "";

    document.getElementById("formTitle").textContent = "Add New Bus";

    document.getElementById("submitBtn").textContent = "Add Bus";
}

// LOAD DATA WHEN PAGE OPENS
loadBuses();
