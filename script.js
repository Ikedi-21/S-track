const subjectCount = document.getElementById("subjectCount");
      const generateSubjects = document.getElementById("generateSubjects");
      const addStudents = document.getElementById("addStudent");
      const errmsg = document.getElementById("ermsg");
      const subjectsContainer = document.getElementById("subjectsContainer");
      const studentList = document.getElementById("studentList");

      let students = [];

      function updateGenerateLabel() {
        const hasValue = Array.from(subjectsContainer.querySelectorAll("input")).some(
          (input) => input.value.trim() !== ""
        );
        generateSubjects.textContent = hasValue ? "Clear All" : "Generate";
      }

      function clearAll() {
        subjectsContainer.innerHTML = "";
        subjectCount.value = "";
        errmsg.textContent = "";
        updateGenerateLabel();
      }

      subjectsContainer.addEventListener("input", updateGenerateLabel);
      subjectCount.addEventListener("input", updateGenerateLabel);

      generateSubjects.addEventListener("click", () => {
        if (generateSubjects.textContent === "Clear All") {
          clearAll();
          return;
        }

        const count = parseInt(subjectCount.value);
        subjectsContainer.innerHTML = "";
        errmsg.innerHTML = "";

        if (isNaN(count) || count < 1) {
          errmsg.textContent = "Please enter a valid number of subjects (at least 1).";
          return;
        }

       + if (count > 10) {
          errmsg.textContent = "⚠ Maximum number of subjects is 10";
          errmsg.style.color = "red";
          errmsg.style.fontSize = "0.9em";
          return;
        }

        for (let i = 1; i <= count; i++) {
          const row = document.createElement("div");
          row.className = "subject-row";

          let subjectInput = document.createElement("input");
          subjectInput.type = "text";
          subjectInput.placeholder = `Subject ${i}`;
          subjectInput.classList.add("subjectInput");

          let gradeInput = document.createElement("input");
          gradeInput.type = "number";
          gradeInput.placeholder = `Grade (1-100)`;
          gradeInput.classList.add("gradeInput");

          row.append(subjectInput, gradeInput);
          subjectsContainer.appendChild(row);
        }

        updateGenerateLabel();
      });

      addStudents.addEventListener("click", () => {
        const studentName = document.getElementById("studentName").value.trim();
        const subjectInputs = subjectsContainer.querySelectorAll(".subjectInput");
        const gradeInputs = subjectsContainer.querySelectorAll(".gradeInput");

        errmsg.style.color = "red";
        errmsg.style.fontSize = "0.9em";

        if (!studentName) {
          errmsg.textContent = "⚠ Please enter a student name.";
          return;
        }

        if (subjectInputs.length === 0) {
          errmsg.textContent = "⚠ Please generate and fill in subjects first.";
          return;
        }

        const subjects = [];
        let hasError = false;

        subjectInputs.forEach((subjectInput, i) => {
          const name = subjectInput.value.trim();
          const grade = parseFloat(gradeInputs[i].value);
          if (!name || isNaN(grade) || grade < 1 || grade > 100) {
            hasError = true;
          } else {
            subjects.push({ name, grade });
          }
        });

        if (hasError) {
          errmsg.textContent = "⚠ Fill in all subject names and valid grades (1–100).";
          return;
        }

        students.push({ studentName, subjects });

        document.getElementById("studentName").value = "";
        clearAll();
        errmsg.textContent = "";

        renderStudentList();
      });

      function calculateAverage(subjects) {
        const total = subjects.reduce((sum, s) => sum + s.grade, 0);
        return (total / subjects.length).toFixed(2);
      }

      function getRemark(avg) {
        if (avg >= 75) return { text: "Excellent 🏆", color: "#2e7d32" };
        if (avg >= 50) return { text: "Average ", color: "#e65100" };
        return { text: "Needs Improvement ⚠", color: "#c62828" };
      }

      function renderStudentList() {
        document.querySelector(".con").style.display = "none";
        studentList.style.display = "flex";

        studentList.innerHTML = `
          <div class="list-con">
            <div class="list-header">
              <h2>Student Records</h2>
              <button id="addAnotherBtn">+ Add Student</button>
            </div>
            <div class="cards-wrapper">
              ${students.map((student, index) => `
                <div class="student-card">
                  <div class="card-top">
                    <span class="card-name">${student.studentName}</span>
                    <span class="card-count">${student.subjects.length} subject${student.subjects.length > 1 ? "s" : ""}</span>
                  </div>
                  <ul class="subject-list">
                    ${student.subjects.map(s => `
                      <li>
                        <span class="subj-name">${s.name}</span>
                        <span class="subj-grade">${s.grade}</span>
                      </li>`).join("")}
                  </ul>
                  <div class="card-footer">
                    <button class="calc-btn" data-index="${index}">Calculate Average</button>
                    <div class="avg-result" id="avg-${index}"></div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        `;

        document.getElementById("addAnotherBtn").addEventListener("click", () => {
          document.querySelector(".con").style.display = "flex";
          studentList.style.display = "none";
        });

        studentList.querySelectorAll(".calc-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const index = btn.dataset.index;
            const avg = calculateAverage(students[index].subjects);
            const remark = getRemark(avg);
            const avgDiv = document.getElementById(`avg-${index}`);
            avgDiv.innerHTML = `<span style="color:${remark.color}">${avg}% — ${remark.text}</span>`;
            btn.textContent = "Recalculate";
          });
        });
      }