let requests = [];

function addRequest() {
  let title = document.getElementById("title").value;
  let priority = document.getElementById("priority").value;

  if (title === "") return;

  requests.push({ title: title, priority: priority });

  showRequests();
  document.getElementById("title").value = "";
}

function showRequests() {
  let table = document.getElementById("requestTable");
  table.innerHTML = "";

  for (let i = 0; i < requests.length; i++) {
    table.innerHTML +=
      "<tr><td>" +
      requests[i].title +
      "</td><td>" +
      requests[i].priority +
      "</td></tr>";
  }
}
    
    


    

