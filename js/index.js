const myModal = document.getElementById("exampleModal");
const myInput = document.getElementById("fullName");

if (myModal && myInput) {
    myModal.addEventListener("shown.bs.modal", () => {
        myInput.focus();
    });

    myModal.addEventListener("hide.bs.modal", () => {
        if (document.activeElement) {
            document.activeElement.blur();
        }
    });
}
myModal.addEventListener("hidden.bs.modal", () => {
    clearForm();

    document.getElementById("addBtn").classList.remove("d-none");
    document.getElementById("updateBtn").classList.add("d-none");

    currentIndex = "";
});

var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var contactGroup = document.getElementById("group");
var imageProfile = document.getElementById("imageContact");
var itemDesc = document.getElementById("note");
var favoriteCheck = document.getElementById("favoriteCheck");
var emergencyCheck = document.getElementById("emergencyCheck");

var contacts = [];
var currentIndex = "";

if (localStorage.getItem("contacts") != null) {
    contacts = JSON.parse(localStorage.getItem("contacts"));
    displayContacts(contacts);
}

function addcontact() {

    var requiredFields = [
        { input: fullName, name: "Name" },
        { input: phoneNumber, name: "Phone" },
        { input: emailAddress, name: "Email" }
    ];

    for (var i = 0; i < requiredFields.length; i++) {

        var field = requiredFields[i];

        if (field.input.value === "") {

            Swal.fire({
                title: `Missing ${field.name}`,
                text: `Please enter a ${field.name.toLowerCase()} for the contact!`,
                icon: "error",
                confirmButtonText: "OK",
                confirmButtonColor: "#d33"
            });

            return;
        }
    }

    var duplicateContact = contacts.find(
        c => c.phone === phoneNumber.value
    );

    if (duplicateContact) {

        Swal.fire({
            title: "Duplicate Phone Number",
            text: `A contact with this phone number already exists: ${duplicateContact.name}`,
            icon: "error"
        });

        return;
    }

    var contact = {
        id: contacts.length,
        name: fullName.value,
        phone: phoneNumber.value,
        email: emailAddress.value,
        address: address.value,
        group: contactGroup.value,
        desc: itemDesc.value,
        image: imageProfile.files[0]?.name,
        favorite: favoriteCheck ? favoriteCheck.checked : false,
        emergency: emergencyCheck ? emergencyCheck.checked : false
    };

    contacts.push(contact);

    displayContacts(contacts);

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    clearForm();

    Swal.fire({
        title: "Added",
        text: "Contact has been added successfully.",
        icon: "success",
        draggable: true,
        showConfirmButton: false,
        timer: 1000,
        timerProgressBar: false
    });

    resetModal();
}

function displayContacts(list) {

    var cartona = "";
    var items = "";
    var favContact = "";

    for (var i = 0; i < list.length; i++) {

        if (list[i] == null) {
            continue;
        }

        var name = list[i].name || "No Name";
        var nameParts = name.trim().split(" ");
        var initials = "";

        if (nameParts.length >= 2) {
            initials = nameParts[0][0] + nameParts[1][0];
        } else if (
            nameParts.length === 1 &&
            nameParts[0] !== ""
        ) {
            initials = nameParts[0].slice(0, 2);
        } else {
            initials = "UN";
        }

        initials = initials.toUpperCase();

        var groupColorClass = "";
        var groupNameText = "";

        if (
            list[i].group &&
            list[i].group !== "Select a group"
        ) {

            groupNameText = list[i].group;

            var groupLower = list[i].group.toLowerCase();

            if (groupLower === "friends") {
                groupColorClass = "badge-group-friends";
            } else if (groupLower === "family") {
                groupColorClass = "badge-group-family";
            } else if (groupLower === "work") {
                groupColorClass = "badge-group-work";
            } else if (groupLower === "school") {
                groupColorClass = "badge-group-school";
            } else if (groupLower === "other") {
                groupColorClass = "badge-group-other";
            }
        }

        cartona += `
            <div class="col-6">
                <div class="card contact-main-card rounded-4 overflow-hidden border-0 mb-4">
                    <div class="card-body p-3 bg-white">

                        <div class="d-flex align-items-start gap-3 mb-3">

                            <div class="avatar-wrapper position-relative">

                                ${list[i].image ? `
                                    <div class="image-profile overflow-hidden">
                                        <img
                                            src="images/${list[i].image}"
                                            alt="Profile"
                                            class="w-100 h-100 object-fit-cover">
                                    </div>
                                ` : `
                                    <div class="contact-card-avatar d-flex align-items-center justify-content-center fw-bold text-white fs-4">
                                        ${initials}
                                    </div>
                                `}

                                ${list[i].favorite === true ? `
                                    <span class="avatar-badge badge-star position-absolute d-flex align-items-center justify-content-center">
                                        <i class="fa-solid fa-star"></i>
                                    </span>
                                ` : ""}

                                ${list[i].emergency === true ? `
                                    <span class="avatar-badge badge-heart position-absolute d-flex align-items-center justify-content-center">
                                        <i class="fa-solid fa-heart-pulse"></i>
                                    </span>
                                ` : ""}

                            </div>

                            <div class="contact-meta">

                                <h4 class="contact-main-name mb-2 fw-bold text-dark">
                                    ${list[i].name}
                                </h4>

                                <div class="phone-wrapper d-flex align-items-center gap-1">

                                    <span class="phone-icon-box d-flex align-items-center justify-content-center">
                                        <i class="fa-solid fa-phone"></i>
                                    </span>

                                    <span class="contact-main-phone">
                                        ${list[i].phone}
                                    </span>

                                </div>

                            </div>

                        </div>

                        <div class="contact-details-box ps-1">

                            <div class="email-wrapper d-flex align-items-center gap-1 mb-3">

                                <span class="email-icon-box d-flex align-items-center justify-content-center">
                                    <i class="fa-solid fa-envelope"></i>
                                </span>

                                <span class="contact-main-email">
                                    ${list[i].email || ""}
                                </span>

                            </div>

                            ${list[i].address ? `
                                <div class="address-wrapper d-flex align-items-center gap-1 mb-3">

                                    <span class="address-icon-box d-flex align-items-center justify-content-center">
                                        <i class="fa-solid fa-location-dot"></i>
                                    </span>

                                    <span class="contact-main-address text-muted">
                                        ${list[i].address}
                                    </span>

                                </div>
                            ` : ""}

                            <div class="badges-wrapper d-flex align-items-center gap-2">

                                ${groupColorClass ? `
                                    <div class="badge-group-tag ${groupColorClass} d-inline-flex align-items-center px-2 py-1 rounded-3">
                                        <span>${groupNameText}</span>
                                    </div>
                                ` : ""}

                                ${list[i].emergency === true ? `
                                    <div class="badge-emergency-tag d-inline-flex align-items-center gap-1 px-2 py-1 rounded-3">
                                        <span>Emergency</span>
                                    </div>
                                ` : ""}

                            </div>

                        </div>

                    </div>

                    <div class="card-footer contact-card-footer d-flex align-items-center justify-content-between px-4 py-3 border-0">

                        <div class="d-flex gap-2">

                            <a
                                href="tel:${list[i].phone}"
                                class="action-btn btn-call-green d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-phone"></i>
                            </a>

                            <a
                                href="mailto:${list[i].email}"
                                class="action-btn btn-mail-purple d-flex align-items-center justify-content-center">
                                <i class="fa-solid fa-envelope"></i>
                            </a>

                        </div>

                        <div class="d-flex gap-2">

                            <button
                                onclick="updateStatus(${i}, 'favorite')"
                                class="action-btn ${
                                    list[i].favorite === true
                                        ? "btn-tool-star btn-tool-star-active"
                                        : "btn-tool-not-added-star"
                                } d-flex align-items-center justify-content-center">

                                <i class="${
                                    list[i].favorite === true
                                        ? "fa-solid"
                                        : "fa-regular"
                                } fa-star"></i>

                            </button>

                            <button
                                onclick="updateStatus(${i}, 'emergency')"
                                class="action-btn ${
                                    list[i].emergency === true
                                        ? "btn-tool-heart btn-tool-heart-pulse-active"
                                        : "btn-tool-not-added-heart"
                                } d-flex align-items-center justify-content-center">

                                <i class="${
                                    list[i].emergency === true
                                        ? "fa-solid fa-heart-pulse"
                                        : "fa-regular fa-heart"
                                }"></i>

                            </button>

                            <button
                                class="action-btn btn-tool-edit d-flex align-items-center justify-content-center"
                                onclick="getDatatoUpdate(${i})">

                                <i class="fa-solid fa-pen"></i>

                            </button>

                            <button
                                class="action-btn btn-tool-delete d-flex align-items-center justify-content-center"
                                onclick="deleteContact(${list[i].id})">

                                <i class="fa-solid fa-trash"></i>

                            </button>

                        </div>

                    </div>

                </div>
            </div>
        `;

        if (list[i].emergency === true) {

            items += `
                <div class="emergency-contact all-contact d-flex align-items-center justify-content-between p-2 rounded-4 mb-2">

                    <div class="d-flex align-items-center gap-3">

                        <div class="contact-person d-flex align-items-center justify-content-center fw-bold text-white">
                            ${initials}
                        </div>

                        <div class="contact-info d-flex flex-column">

                            <h4 class="contact-name mb-0 fw-semibold text-dark">
                                ${list[i].name}
                            </h4>

                            <span class="contact-phone text-muted">
                                ${list[i].phone}
                            </span>

                        </div>

                    </div>

                    <a
                        href="tel:${list[i].phone}"
                        class="call-btn d-flex align-items-center justify-content-center">

                        <i class="fa-solid fa-phone"></i>

                    </a>

                </div>
            `;
        }

        if (list[i].favorite === true) {

            favContact += `
                <div class="all-contact favorite-contact d-flex align-items-center justify-content-between p-2 rounded-4 mb-2">

                    <div class="d-flex align-items-center gap-3">

                        <div class="contact-person d-flex align-items-center justify-content-center fw-bold text-white">
                            ${initials}
                        </div>

                        <div class="contact-info d-flex flex-column">

                            <h4 class="contact-name mb-0 fw-semibold text-dark">
                                ${list[i].name}
                            </h4>

                            <span class="contact-phone text-muted">
                                ${list[i].phone}
                            </span>

                        </div>

                    </div>

                    <a
                        href="tel:${list[i].phone}"
                        class="call-btn-favorite d-flex align-items-center justify-content-center">

                        <i class="fa-solid fa-phone"></i>

                    </a>

                </div>
            `;
        }
    }

    document.getElementById("contactItems").innerHTML = cartona;
    document.getElementById("myContact").innerHTML = items;
    document.getElementById("myContactFav").innerHTML = favContact;

    var noContactsMsg = document.getElementById("noContactsMsg");
    var contactItems = document.getElementById("contactItems");

    if (list.length === 0) {
        noContactsMsg.classList.remove("d-none");
        contactItems.classList.add("d-none");
    } else {
        noContactsMsg.classList.add("d-none");
        contactItems.classList.remove("d-none");
    }

    var noFavMsg = document.getElementById("noFavMsg");

    if (favContact === "") {
        noFavMsg.classList.remove("d-none");
    } else {
        noFavMsg.classList.add("d-none");
    }

    var noEmgMsg = document.getElementById("noEmgMsg");

    if (items === "") {
        noEmgMsg.classList.remove("d-none");
    } else {
        noEmgMsg.classList.add("d-none");
    }

    updateCounters();
}

function updateCounters() {

    var favoriteCount = 0;
    var emergencyCount = 0;

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i]) {

            contacts[i].favorite && favoriteCount++;
            contacts[i].emergency && emergencyCount++;

        }
    }

    document.getElementById("favCount").innerHTML = favoriteCount;
    document.getElementById("emeCount").innerHTML = emergencyCount;
    document.getElementById("totalCount").innerHTML = contacts.length;
    document.getElementById("contactCount").innerHTML = contacts.length;
}

function deleteContact(id) {

    var contactToDelete = contacts.find(
        c => c && c.id === id
    );

    Swal.fire({
        title: "Delete Contact?",
        text: `Are you sure you want to delete ${contactToDelete.name}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {

        if (result.isConfirmed) {

            var index = contacts.findIndex(
                c => c && c.id === id
            );

            if (index !== -1) {

                contacts.splice(index, 1);

                localStorage.setItem(
                    "contacts",
                    JSON.stringify(contacts)
                );

                displayContacts(contacts);

                Swal.fire({
                    title: "Deleted!",
                    text: "Contact has been deleted.",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 1000,
                    timerProgressBar: false
                });
            }
        }
    });
}

function clearForm() {

    fullName.value = "";
    phoneNumber.value = "";
    emailAddress.value = "";
    address.value = "";
    itemDesc.value = "";

    fullName.classList.remove("is-valid", "is-invalid");
    emailAddress.classList.remove("is-valid", "is-invalid");
    phoneNumber.classList.remove("is-valid", "is-invalid");

    contactGroup.value = "select a group";

    imageProfile.value = "";

    if (favoriteCheck) {
        favoriteCheck.checked = false;
    }

    if (emergencyCheck) {
        emergencyCheck.checked = false;
    }
}

function resetModal() {

    clearForm();

    currentIndex = "";

    document.getElementById("addBtn").classList.remove("d-none");
    document.getElementById("updateBtn").classList.add("d-none");

    var modalElement = document.getElementById("exampleModal");
    var modal = bootstrap.Modal.getInstance(modalElement);

    if (modal) {
        modal.hide();
    }
}

function getDatatoUpdate(index) {

    currentIndex = index;

    fullName.value = contacts[index].name;
    phoneNumber.value = contacts[index].phone;
    emailAddress.value = contacts[index].email;
    address.value = contacts[index].address;
    contactGroup.value = contacts[index].group;
    itemDesc.value = contacts[index].desc;

    favoriteCheck.checked = contacts[index].favorite;
    emergencyCheck.checked = contacts[index].emergency;

    document.getElementById("addBtn").classList.add("d-none");
    document.getElementById("updateBtn").classList.remove("d-none");

    var modalElement = document.getElementById("exampleModal");

    var modal = bootstrap.Modal.getOrCreateInstance(
        modalElement,
        {
            backdrop: "static",
            keyboard: false
        }
    );

    modal.show();
}

function updateContact() {

    if (currentIndex === "") {
        return;
    }

    contacts[currentIndex].name = fullName.value;
    contacts[currentIndex].phone = phoneNumber.value;
    contacts[currentIndex].email = emailAddress.value;
    contacts[currentIndex].address = address.value;
    contacts[currentIndex].group = contactGroup.value;
    contacts[currentIndex].desc = itemDesc.value;

    contacts[currentIndex].favorite = favoriteCheck.checked;
    contacts[currentIndex].emergency = emergencyCheck.checked;

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    displayContacts(contacts);

    Swal.fire({
        title: "Updated!",
        text: "Contact has been updated successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 1000
    });

    resetModal();
}

function cancelEdit() {
    resetModal();
}

document.getElementById("updateBtn")
    .addEventListener("click", updateContact);

function updateStatus(index, property) {

    contacts[index][property] =
        !contacts[index][property];

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    displayContacts(contacts);
}

function searchContact(term) {

    var filtered = [];
    var searchLower = term.toLowerCase();

    if (term === "") {
        displayContacts(contacts);
        return;
    }

    for (var i = 0; i < contacts.length; i++) {

        if (contacts[i]) {

            var name =
                (contacts[i].name || "").toLowerCase();

            var email =
                (contacts[i].email || "").toLowerCase();

            var phone =
                (contacts[i].phone || "").toString();

            if (
                name.includes(searchLower) ||
                email.includes(searchLower) ||
                phone.includes(searchLower)
            ) {
                filtered.push(contacts[i]);
            }
        }
    }

    displayContacts(filtered);
}

function validateContact(element) {

    var regex = {
        fullName: /^[A-Za-z\s]{2,50}$/,
        phoneNumber: /^((02)?01[012][0-9]{8})$/,
        emailAddress: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    };

    if (element.value === "") {

        element.classList.remove("is-invalid");
        element.classList.remove("is-valid");

        return;
    }

    if (regex[element.id].test(element.value)) {

        element.classList.add("is-valid");
        element.classList.remove("is-invalid");

    } else {

        element.classList.remove("is-valid");
        element.classList.add("is-invalid");
    }
}