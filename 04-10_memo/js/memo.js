"use strict";
window.addEventListener(
  "DOMContentLoaded",
  function () {
    if (typeof localStorage === "undefined") {
      window.alert("このブラウザはLocal Storage機能が実装されていません");
      return;
    } else {
      viewStorage();
      saveLocalStorage();
      delLocalStorage();
      allClearLocalStorage();
      selectTable();
    }
  },
  false
);

function saveLocalStorage() {
  const save = document.getElementById("save");
  save.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const key = document.getElementById("textKey").value;
      const value = document.getElementById("textMemo").value;

      if (key == "" || value == "") {
        playSound("error");
        Swal.fire({
          title: "Memo app",
          html: "Key,Memoはいずれも必須です。",
          type: "error",
          background: 'url("img/beige.jpg") center/cover no-repeat',
          allowOutsideClick: false,
        });
        return;
      } else {
        let w_msg =
          "LocalStorageに\n「" +
          key +
          " " +
          value +
          " 」\nを保存(save)しますか。";
        playSound("question");
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          background: 'url("img/png-watercolor.jpg") center/cover no-repeat',
          showCancelButton: true,
        }).then(function (result) {
          if (result.value === true) {
            localStorage.setItem(key, value);
            viewStorage();
            let w_msg =
              "LocalStorageに" +
              key +
              " " +
              value +
              "を保存（ほぞん）しました。";
            playSound("success");
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              background:
                'url("img/pngtree-minimalist.jpg") center/cover no-repeat',
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}

//3.localStorageから選択されている行を削除
function delLocalStorage() {
  const del = document.getElementById("del");
  del.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      const chkbox1 = document.getElementsByName("chkbox1");
      const table1 = document.getElementById("table1");

      let w_cnt = 0;
      w_cnt = selectCheckBox("del");

      if (w_cnt >= 1) {
        //const key = document.getElementById("textKey").value;
        //const value = document.getElementById("textMemo").value;

        let w_msg =
          "LocalStorageから選択されている" +
          w_cnt +
          " 件を削除(delete)しますか。";
        playSound("question");
        Swal.fire({
          title: "Memo app",
          html: w_msg,
          type: "question",
          background: 'url("img/png-watercolor.jpg") center/cover no-repeat',
          showCancelButton: true,
        }).then(function (result) {
          if (result.value) {
            for (let i = 0; i < chkbox1.length; i++) {
              if (chkbox1[i].checked) {
                localStorage.removeItem(
                  table1.rows[i + 1].cells[1].firstChild.data
                );
              }
            }
            viewStorage();
            let w_msg =
              "LocalStorageから" + w_cnt + "件を削除（delete）しました。";
            playSound("success");
            Swal.fire({
              title: "Memo app",
              html: w_msg,
              type: "success",
              background:
                'url("img/pngtree-minimalist.jpg") center/cover no-repeat',
              allowOutsideClick: false,
            });
            document.getElementById("textKey").value = "";
            document.getElementById("textMemo").value = "";
          }
        });
      }
    },
    false
  );
}
const table1 = document.getElementById("table1");
table1.addEventListener(
  "click",
  (e) => {
    if (e.target.classList.contains("trash") === true) {
      const tr = e.target.parentNode.parentNode;
      const w_key = tr.cells[1].textContent;
      const w_value = tr.cells[2].textContent;
      const w_msg =
        "LocalStorageから選択されている" +
        w_key +
        " " +
        w_value +
        "を削除(delete)しますか。";
      playSound("question");
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        background: 'url("img/png-watercolor.jpg") center/cover no-repeat',
        showCancelButton: true,
      }).then(function (result) {
        if (result.value) {
          localStorage.removeItem(w_key);
          viewStorage();
          let w_msg =
            "LocalStorageから" +
            w_key +
            " " +
            w_value +
            "を削除（delete）しました。";
          playSound("success");
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            background:
              'url("img/pngtree-minimalist.jpg") center/cover no-repeat',
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    }
  },
  false
);

//const tr = e.target.closest("tr");
//let tr = e.target.parentNode.parentNode;
//tr.parentNode.deleteRow(tr.sectionRowIndex)
//const key = tr.cells[1].firstChild.data;
//localStorage.removeItem(key);

function allClearLocalStorage() {
  const allClear = document.getElementById("allClear");

  allClear.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      let w_msg =
        "LocalStorageのデータを全て削除(all clear) します。\nよろしいですか。";
      playSound("question");
      Swal.fire({
        title: "Memo app",
        html: w_msg,
        type: "question",
        background: 'url("img/png-watercolor.jpg") center/cover no-repeat',
        showCancelButton: true,
      }).then(function (result) {
        if (result.value) {
          localStorage.clear();
          viewStorage();
          let w_msg = "LocalStorageのデータをすべて削除（all clear）しました。";
          playSound("success");
          Swal.fire({
            title: "Memo app",
            html: w_msg,
            type: "success",
            background:
              'url("img/pngtree-minimalist.jpg") center/cover no-repeat',
            allowOutsideClick: false,
          });
          document.getElementById("textKey").value = "";
          document.getElementById("textMemo").value = "";
        }
      });
    },
    false
  );
}

function selectTable() {
  const select = document.getElementById("select");
  select.addEventListener(
    "click",
    function (e) {
      e.preventDefault();
      selectCheckBox("select");
    },
    false
  );
}

function selectCheckBox(mode) {
  //let w_sel = "0";
  let w_cnt = 0;

  const chkbox1 = document.getElementsByName("chkbox1");
  const table1 = document.getElementById("table1");
  let w_textKey = "";
  let w_textMemo = "";

  for (let i = 0; i < chkbox1.length; i++) {
    if (chkbox1[i].checked) {
      if (w_cnt === 0) {
        w_textKey = table1.rows[i + 1].cells[1].firstChild.data;
        w_textMemo = table1.rows[i + 1].cells[2].firstChild.data;
      }
      w_cnt++;
    }
  }

  document.getElementById("textKey").value = w_textKey;
  document.getElementById("textMemo").value = w_textMemo;

  if (mode === "select") {
    if (w_cnt === 1) {
      return w_cnt;
    } else {
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "１つ選択（select）してください。",
        type: "error",
        background: 'url("img/beige.jpg") center/cover no-repeat',
      });
    }
  }
  if (mode === "del") {
    if (w_cnt >= 1) {
      return w_cnt;
    } else {
      playSound("error");
      Swal.fire({
        title: "Memo app",
        html: "１つ以上選択（select）してください。",
        type: "error",
        background: 'url("img/beige.jpg") center/cover no-repeat',
        allowOutsideClick: false,
      });
    }
  }
  return w_cnt;
}

function playSound(type) {
  const soundMap = {
    error: "./sound/error.mp3",
    question: "./sound/question.mp3",
    success: "./sound/success.mp3",
  };
  const src = soundMap[type];
  if (!src) return;

  const audio = new Audio(src);
  audio.currentTime = 0;
  audio.play().catch((err) => {
    console.warn("Sound play blocked:", err);
  });
}

function viewStorage() {
  const list = document.getElementById("list");

  while (list.rows[0]) {
    list.deleteRow(0);
  }
  for (let i = 0; i < localStorage.length; i++) {
    let w_key = localStorage.key(i);

    let tr = document.createElement("tr");
    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");
    let td4 = document.createElement("td");
    list.appendChild(tr);
    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);
    tr.appendChild(td4);

    td1.innerHTML = " <input name='chkbox1' type='checkbox'>";
    td2.innerHTML = w_key;
    td3.innerHTML = localStorage.getItem(w_key);
    td4.innerHTML = '<img src="img/trash_icon.png" class="trash">';
  }
  $("#table1").tablesorter({
    sortList: [[1, 0]],
  });

  $("#table1").trigger("update");
}
