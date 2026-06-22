function openPage(page){

window.location.href="pages/"+page;

}


// Owner login status

let ownerLogin=false;


// Employee timing

let startTime="08:00";

let endTime="20:00";



function checkEmployeeTime(){


let now=new Date();


let hour=now.getHours();



if(hour < 8 || hour >=20){


alert(
"Duty time only"
);


return false;


}


return true;


}




function saveAttendance(role="employee"){



// employee time check

if(role=="employee"){


if(!checkEmployeeTime())
return;


}




let records =
JSON.parse(localStorage.getItem("attendance"))
|| [];




let record={


id:Date.now(),


name:
document.getElementById("name").value,


zone:
document.getElementById("zone").value,


status:
document.querySelector(
'input[name="status"]:checked'
).value,


time:
new Date().toLocaleString(),


submittedBy:role



};



records.push(record);



localStorage.setItem(

"attendance",

JSON.stringify(records)

);



alert("Attendance Saved");



location.reload();



}






// OWNER DELETE


function deleteAttendance(id){



let data =
JSON.parse(localStorage.getItem("attendance"))
|| [];



data =
data.filter(
item=>item.id!=id
);



localStorage.setItem(

"attendance",

JSON.stringify(data)

);



location.reload();


}
