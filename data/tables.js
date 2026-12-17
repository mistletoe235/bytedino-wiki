const table = (rows) =>
  '<table>' +
  rows
    .map((row, i) => {
      const tag = i ? 'td' : 'th';
      return '<tr>' + row.map((cell) => `<${tag}>${cell}</${tag}>`).join('') + '</tr>';
    })
    .join('') +
  '</table>';
module.exports = (lang) => {
  const i = ['cn', 'en', 'es'].indexOf(lang);
  const codes =
    '.- -... -.-. -.. . ..-. --. .... .. .--- -.- .-.. -- -. --- .--. --.- .-. ... - ..- ...- .-- -..- -.-- --.. ----- .---- ..--- ...-- ....- ..... -.... --... ---.. ----.'.split(
      ' ',
    );
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const symbol = ['字符', 'Sign', 'Signo'][i],
    code = ['电码', 'Code', 'Código'][i];
  return {
    notes: table([
      ['', 'C', 'D', 'E', 'F', 'G', 'A', 'B'],
      ['♪', 'do', 're', 'mi', 'fa', 'sol', 'la', 'si'],
      ['Hz', 262, 294, 330, 349, 392, 440, 494],
      ['MIDI', 60, 62, 64, 65, 67, 69, 71],
    ]),
    morse: table([
      [symbol, code, symbol, code],
      ...Array.from({ length: 18 }, (_, j) => [letters[j], codes[j], letters[j + 18], codes[j + 18]]),
    ]),
    gestures: table([
      [['手势', 'Gesture', 'Gesto'][i], ['返回值', 'Reading', 'Lectura'][i]],
      ...[
        '左右|Left and right|Izquierda y derecha',
        '上下|Up and down|Arriba y abajo',
        '前后|Forwards and back|Adelante y atrás',
        '顺时针与逆时针|Clockwise and counterclockwise|Horario y antihorario',
      ].map((v, j) => [
        v.split('|')[i],
        ['left / right', 'up / down', 'forward / backward', 'clockwise / anti-clockwise'][j],
      ]),
    ]),
    steer: table([
      [['黑线位置', 'Line', 'Línea'][i], ['左轮', 'Left', 'Izq.'][i], ['右轮', 'Right', 'Der.'][i]],
      [1, 10, 40],
      [2, 20, 40],
      [3, 40, 40],
      [4, 40, 20],
      [5, 40, 10],
    ]),
  };
};
