
    async function load() {
      const res = await fetch("http://localhost:3000/interventions");
      const data = await res.json();

      const container = document.getElementById("list");
      container.innerHTML = "";

      data.forEach(i => {
        const div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.padding = "10px";
        div.style.margin = "5px 0";

        div.innerHTML = `
          <b>${i.title}</b> - ${i.technician} <br>
          Status: ${i.status} <br>
          <select onchange="update(${i.id}, this.value)">
            <option ${i.status === "To Do" ? "selected" : ""}>To Do</option>
            <option ${i.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option ${i.status === "Done" ? "selected" : ""}>Done</option>
          </select>
        `;

        container.appendChild(div);
      });
    }

    async function create() {
      await fetch("http://localhost:3000/interventions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: document.getElementById("title").value,
          technician: document.getElementById("tech").value
        })
      });
      load();
    }

    async function update(id, status) {
      await fetch(`http://localhost:3000/interventions/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      load();
    }

    load();