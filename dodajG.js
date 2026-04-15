function AddPerson(){
var nazwa= document.createElement("h3");
var wiek= document.createElement("p");
var opis= document.createElement("p");
var imie = document.getElementById("imie").value;
var nazwisko = document.getElementById("nazw").value;
var imieinazw = document.createTextNode(imie + ' ' + nazwisko);
wiek = '(wiek: '+document.getElementById("wiek").value+') ';
opis = document.getElementById("opis").value;
nazwa.appendChild(imieinazw);
var Node=
document.createElement("div").appendChild(document.createElement("p"));
Node.innerText = wiek+opis;
document.querySelector("body > div").appendChild(nazwa);
document.querySelector("body > div").appendChild(Node);
}