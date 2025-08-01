
const ramos = 
[

{
"id": "intro",
"nombre": "Intro a la Ingeniería",
"creditos": 3,
"requisitos": [],
"abre": ["mecanica"],
"semestre": 1
},
{
"id": "mecanica",
"nombre": "Mecánica",
"creditos": 4,
"requisitos": ["intro"],
"abre": ["materiales"],
"semestre": 2
}

// Los demás ramos deben ir aquí, insertados automáticamente desde el mensaje anterior...

];

const mallaDiv = document.getElementById('malla');
let creditosAprobados = 0;

function crearTarjeta(ramo) {
  const div = document.createElement('div');
  div.className = 'ramo bloqueado';
  div.id = ramo.id;
  div.textContent = `${ramo.nombre} (${ramo.creditos} cr.)`;
  if (ramo.requisitos.length === 0) div.classList.remove('bloqueado');
  div.onclick = () => {
    if (div.classList.contains('bloqueado')) return;
    if (div.classList.contains('aprobado')) return;
    div.classList.add('aprobado');
    creditosAprobados += ramo.creditos;
    document.getElementById('creditos').textContent = `Créditos aprobados: ${creditosAprobados}`;
    desbloquear(ramo.id);
  };
  mallaDiv.appendChild(div);
}

function desbloquear(idRamoAprobado) {
  ramos.forEach(ramo => {
    if (ramo.requisitos.includes(idRamoAprobado)) {
      const todosAprobados = ramo.requisitos.every(req => 
        document.getElementById(req)?.classList.contains('aprobado'));
      if (todosAprobados) {
        const div = document.getElementById(ramo.id);
        if (div) div.classList.remove('bloqueado');
      }
    }
  });
}

ramos.forEach(crearTarjeta);
