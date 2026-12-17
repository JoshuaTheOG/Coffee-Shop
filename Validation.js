function ValidateVacancyForm() {
	const form = document.forms["VacancyApplicationForm"];
	let isValid = true;


	const setError = (id, message) => {
		document.getElementById(id).textContent = message;
		if (message) isValid = false;
	};


	const fname = form["fname"].value.trim();
	setError("fNameError", fname === "" ? "Please Enter Your First Name" : "");


	const sname = form["sname"].value.trim();
	setError("sNameError", sname === "" ? "Please Enter Your Last Name" : "");


	const isYes = document.getElementById("ukResidentYes").checked;
	const isNo = document.getElementById("ukResidentNo").checked;
	setError("ukResidentError", (!isYes && !isNo) ? "Please Indicate UK Residency" : "");


	const telNo = form["telNo"].value.trim();
	if (telNo === "") {
		setError("telNoError", "Enter Your Telephone Number");
	} else if (!/^0\d{10}$/.test(telNo)) {
		setError("telNoError", "Enter 11 Digits Starting With 0");
	} else {
		setError("telNoError", "");
	}


	if (isValid) {
		window.location.href = "thankyou.html";
	}

	return false;
}