var a = document.getElementById('t');
var b = document.getElementById('b');
var l = document.getElementById('l');
var arr = [];

function load() {
  var s = localStorage.getItem('todos');
  if (s) {
    arr = JSON.parse(s);
  }
  r();
}

function r() {
  l.innerHTML = '';
  for (var i = 0; i < arr.length; i++) {
    var li = document.createElement('li');
    li.innerText = arr[i].t;
    if (arr[i].d) {
      li.className = 'done';
    }
    (function(i2){
      li.onclick = function() {
        arr[i2].d = !arr[i2].d;
        localStorage.setItem('todos', JSON.stringify(arr));
        r();
      }
    })(i);
    var x = document.createElement('button');
    x.innerText = 'X';
    x.onclick = (function(i3){
      return function() {
        arr.splice(i3,1);
        localStorage.setItem('todos', JSON.stringify(arr));
        r();
      }
    })(i);
    li.appendChild(x);
    l.appendChild(li);
  }
}

b.onclick = function() {
  if (a.value.trim() !== '') {
    arr.push({ t: a.value, d: false });
    localStorage.setItem('todos', JSON.stringify(arr));
    a.value = '';
    r();
  }
};

load();
