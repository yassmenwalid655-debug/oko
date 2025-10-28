
let container = document.createElement("div");
document.body.appendChild(container);

container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(auto-fit, minmax(280px, 1fr))";
container.style.gap = "20px";
container.style.padding = "30px";
container.style.backgroundColor = "#000";
container.style.textAlign = "center";


let plans = [
  {
    title: "Cheese factory",
    p: "$3.95 / month",
    features: [
      "1 Website",
      "1GB Storage",
      "Unlimited Bandwidth",
      "21/7 Support"
    ]
  },
  {
    title: "Meat factory",
    p: "$16.95 / month",
    features: [
      "10 Websites",
      "10GB Storage",
      "Unlimited Bandwidth",
      "24/8 Support"
    ]
  },
  {
    title: "toy factory",
    p: "$27.50 / month",
    features: [
      " 35 Websites",
      "78GB Storage",
      "Unlimited Bandwidth",
      "22/6 Support"
    ]
  }
];

function createCard(plan) {
  let mm = document.createElement("div");
  let h2 = document.createElement("h2");
  let p = document.createElement("h3");
  let ul = document.createElement("ul");
  let bn = document.createElement("button");

 
  h2.textContent = plan.title;
  p.textContent = plan.p;
  bn.textContent = "SIGN UP";

 
  mm.style.backgroundColor = "#1b2326";
  mm.style.borderRadius = "10px";
  mm.style.padding = "20px";
  mm.style.color = "white";
  mm.style.transition = "transform 0.3s";
  mm.style.display = "flex";
  mm.style.flexDirection = "column";
  mm.style.alignItems = "center";
  mm.style.boxShadow = "0 0 10px rgba(255,255,255,0.1)";
  mm.onmouseover = () => mm.style.transform = "scale(1.05)";
  mm.onmouseout = () => mm.style.transform = "scale(1)";


  h2.style.color = "white";
  h2.style.borderBottom = "2px solid #e51157";
  h2.style.paddingBottom = "5px";
  h2.style.marginBottom = "10px";

  p.style.color = "#e51157";
  p.style.margin = "10px 0";


  ul.style.listStyle = "none";
  ul.style.padding = "0";
  ul.style.margin = "0 0 20px 0";
  plan.features.forEach(f => {
    let li = document.createElement("li");
    li.textContent = f;
    li.style.margin = "6px 0";
    ul.appendChild(li);
  });


  bn.style.backgroundColor = "#e51157";
  bn.style.color = "white";
  bn.style.border = "none";
  bn.style.padding = "10px 20px";
  bn.style.borderRadius = "5px";
  bn.style.cursor = "pointer";
  bn.style.fontWeight = "bold";
  bn.onclick = () => {
    alert(`${plan.title} (${plan.p})`);
  };


  mm.appendChild(h2);
  mm.appendChild(p);
  mm.appendChild(ul);
  mm.appendChild(bn);
  container.appendChild(mm);

}

plans.forEach(p => createCard(p));

