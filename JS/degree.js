class Student {
  #name;
  #id;
  #grades;
  #attendance;
  constructor(name, id, grades, attendance) {
    this.name = name;
    this.id = id;
    this.grades = grades;
    this.attendance = attendance;
  }

  get name() {
    return this.#name;
  }
  set name(value) {
    if (String(value).trim() === "") {
      throw new Error("اكتب الاسم");
    }
    this.#name = String(value).trim();
  }

  get id() {
    return this.#id;
  }
  set id(value) {
    this.#id = value;
  }

  get grades() {
    return this.#grades;
  }
  set grades(values) {
    const labels = ["درجة المادة الأولى", "درجة المادة الثانية", "درجة المادة الثالثة"];
    const checked = [];
    values.forEach((value, i) => {
      if (String(value).trim() === "") {
        throw new Error(`${labels[i]} فاضية`);
      }
      const num = Number(value);
      if (isNaN(num) || num < 0 || num > 100) {
        throw new Error(`${labels[i]} خطا من  0 ل 100`);
      }
      checked.push(num);
    });
    this.#grades = checked;
  }

  get attendance() {
    return this.#attendance;
  }
  set attendance(value) {
    if (String(value).trim() === "") {
      throw new Error("نسبة الحضور فاضية");
    }
    const num = Number(value);
    if (isNaN(num) || num < 0 || num > 100) {
      throw new Error("خطا من  0 ل 100");
    }
    this.#attendance = num;
  }

  getAverage() {
    const total = this.#grades.reduce((acc, grade) => acc + grade, 0);
    return total / this.#grades.length;
  }

  getGrade() {
    const avrg = this.getAverage();
    if (avrg >= 90) return "A";
    else if (avrg >= 80) return "B";
    else if (avrg >= 70) return "C";
    else if (avrg >= 60) return "D";
    else if (avrg >= 50) return "E";
    else return "F";
  }

  getResult() {
    return this.getAverage() >= 50 && this.#attendance >= 75;
  }
}

const studentsList = [];

const nameInput=document.getElementById("stuname");
const grade1=document.getElementById("grade1");
const grade2=document.getElementById("grede2");
const grade3=document.getElementById("grade3");
const att=document.getElementById("attendance");
const addBtn=document.getElementById("button-new");
const mercyBtn=document.getElementById("Btn2");
const errorBox=document.getElementById("error");
const studentsBox=document.getElementById("studines");
const reportBox=document.getElementById("report");

addBtn.onclick =function(){
  try {
    const s= new Student(
      nameInput.value,
      studentsList.length + 1,
      [grade1.value, grade2.value, grade3.value],
      att.value
    );

    studentsList.push(s);
    studentsBox.innerHTML += `<div class="list-group-item">${s.name}</div>`;

    errorBox.classList.add("d-none");
    nameInput.value = "";
    grade1.value = "";
    grade2.value = "";
    grade3.value = "";
    att.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
    errorBox.classList.remove("d-none");
  }
};
mercyBtn.onclick =function(){
  const needSupport = studentsList.filter((x) => {
    const avrge=x.getAverage();
    return avrge >= 40 && avrge < 50;
  });

  if (needSupport.length=== 0) {
    reportBox.innerHTML=`<div class="alert alert-info">مفيش اي طلاب متعثرون</div>`;
    return;
  }

  const afterSupport = needSupport.map((y) => {
    const newGrades = y.grades.map((x) => Math.min(x + 5, 100));
    return new Student(y.name,y.id, newGrades,y.attendance);
  });

  const totalNewAvgs = afterSupport.reduce((acc,x)=> acc +x.getAverage(), 0);
  const overallAverage = totalNewAvgs / afterSupport.length;

  reportBox.innerHTML = `
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">التقرير النهائي ل لجنة الرافه </h5>
        <p>الطلاب المتعثرين: ${afterSupport.length}</p>
        <p>الأسماء: ${afterSupport.map((x)=> x.name).join("، ")}</p>
        <p>المتوسط العام بعد الرافه: ${overallAverage.toFixed(2)}</p>
      </div>
    </div>`;
};