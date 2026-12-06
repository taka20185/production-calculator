$('#calc').on('click', function () {

  const A = Number($('#A').val()) || 0; // 昼勤 計画
  const B = Number($('#B').val()) || 0; // 夜勤 計画
  const C = Number($('#C').val()) || 0; // 昼勤 実績
  const D = Number($('#D').val()) || 0; // 夜勤 実績
  const E = Number($('#E').val()) || 0; // 前日までの生産台数
  const G = Number($('#G').val()) || 0; // 前日までの異差合計

  // 本日の生産台数
  const todayProduction = C + D;

  // 本日までの合計生産台数 F
  const F = todayProduction + E;

  // 異差（修正後）
  const diffDay = C - A;
  const diffNight = D - B;

  // 本日の異差合計
  const diffToday = diffDay + diffNight;

  // 今日までの異差合計
  const diffToDate = G + diffToday;

  // 最終表示値
  const finalValue = F - G - diffToday;

  $('#todayTotal').text(todayProduction);
  $('#totalToDate').text(F);
  $('#diffDay').text(diffDay);
  $('#diffNight').text(diffNight);
  $('#diffToday').text(diffToday);
  $('#diffToDate').text(diffToDate);



  $('#checkResult').html(
    `計画生産台数：<strong>${finalValue}</strong><br>
     この値と計画生産台数は合ってますか？`
  );

});


// サービスワーカーの登録を行う
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('serviceWorker.js').then(function(registration) {
    // 登録成功
    console.log('ServiceWorkerの登録に成功しました。', registration.scope);
  }).catch(function(err) {
    // 登録失敗
    console.log('ServiceWorkerの登録に失敗しました。', err);
  });
};