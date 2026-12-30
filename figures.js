// Original diagrams. Shapes are decorative inside a single labelled image.
function retinaFigure(series) {
  if (series !== 'aging' && series !== 'circuit') return '';
  const frame = (label, caption, drawing) => `<figure class="retinaFigure">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 188" width="100%" style="display:block;height:auto" role="img" aria-label="${label}" font-family="Galmuri11,Dotum,sans-serif" font-size="13" fill="#0a265d">
      <rect width="340" height="188" fill="#f3f7fc"/>
      ${drawing}
    </svg>
    <figcaption>${caption}</figcaption>
  </figure>`;
  const repeat = (n, dx, paint) => Array.from({length:n}, (_,i) =>
    `<g transform="translate(${dx*i} 0)">${paint(i)}</g>`).join('');

  if (series === 'aging') {
    const label = (y, name, text) => `
      <path d="M163 ${y}h23" stroke="#4f6485"/><rect x="161" y="${y-2}" width="4" height="4" fill="#24395b"/>
      <text x="193" y="${y-2}" font-weight="bold">${name}</text>
      <text x="193" y="${y+15}" font-size="12" fill="#314764">${text}</text>`;
    return frame(
      '시세포 아래에는 시세포를 돌보는 망막색소상피가 있습니다. 망막색소상피와 혈관이 많은 맥락막 사이에 세포외기질로 이루어진 브루크막이 있습니다.',
      '망막 바깥쪽과 맥락막의 단면을 단순화한 그림입니다. 각 층의 두께는 실제 비율과 다릅니다.',
      `<g shape-rendering="crispEdges">
        <rect x="12" y="12" width="154" height="164" fill="#dcebf5" stroke="#647590"/>
        ${repeat(7,22,i=>`
          <path fill="#9bdad3" stroke="#184f62" d="M19 15h8v3h-3v7h3v3h3v13h-3v3h-2v4h3v8h-10v-8h3v-4h-2v-3h-3V28h3v-3h3v-7h-3z"/>
          <rect x="20" y="30" width="6" height="9" fill="#226388"/>
          <path fill="#429b9c" stroke="#174c67" d="${i%3===1?'M18 56h10l-3 23h-4z':'M19 56h8v23h-8z'}"/>
          <path d="M21 59h4m-4 4h4m-4 4h4m-4 4h4m-4 4h4" stroke="#c7f4db"/>
          <path d="M12 104V75h3v7h3v-5h1v6h8v-6h2v5h2v-8h3v30Z" fill="#976444" stroke="#553e36"/>
          <rect x="17" y="90" width="12" height="8" rx="4" fill="#432d46"/>
          <path d="M16 86h4m5 0h4m-14 15h7" stroke="#e3b773" stroke-width="2"/>`)}
        <rect x="12" y="105" width="154" height="15" fill="#ffedaa" stroke="#97702e"/>
        ${repeat(7,22,()=>`<path d="M12 110l11 5 11-5M12 115l11-5 11 5" stroke="#b97628" fill="none"/>`)}
        <rect x="12" y="121" width="154" height="55" fill="#f4d9ce" stroke="#ad6f6c"/>
        <path d="M13 130H165M13 161H40L58 145H82L97 160H122L142 145H165M82 145V130M122 160V175" fill="none" stroke="#a44e61" stroke-width="10"/>
        <path d="M13 130H165M13 161H40L58 145H82L97 160H122L142 145H165M82 145V130M122 160V175" fill="none" stroke="#ef8c80" stroke-width="5"/>
      </g>
      ${label(35,'시세포','빛을 감지합니다')}
      ${label(81,'망막색소상피','시세포를 돕습니다')}
      ${label(115,'브루크막','세포외기질이 이룬 막')}
      ${label(151,'맥락막','혈관이 많은 조직')}`
    );
  }

  const contact = x => `<g transform="translate(${x} 0)">
    <rect x="-9" y="58" width="18" height="46" rx="6" fill="#fff0b8" stroke="#aa5c05"/>
    <path d="M0 105v17" stroke="#8d510e" stroke-dasharray="3 2"/>
  </g>`;
  return frame(
    '정상 망막의 신호 전달 경로 예시입니다. 시세포가 빛을 감지하고, 시세포에서 양극세포로, 양극세포에서 신경절세포로 시냅스를 통해 신호가 전달됩니다. 신경절세포가 뇌로 신호를 보냅니다.',
    '정상 망막에서 신호가 이동하는 여러 경로 중 하나를 단순화했습니다. 화살표는 신호가 전달되는 방향입니다.',
    `<g text-anchor="middle" font-weight="bold">
      <text x="53" y="25">시세포</text><text x="157" y="25">양극세포</text><text x="271" y="25">신경절세포</text>
      <g font-size="12" fill="#314764" font-weight="normal">
        <text x="53" y="43">빛 감지</text><text x="157" y="43">신호 전달</text><text x="271" y="43">뇌로 신호 전송</text>
      </g>
    </g>
    <path d="M82 20h36m-6-5 6 5-6 5M195 20h31m-6-5 6 5-6 5" fill="none" stroke="#294782" stroke-width="2"/>
    ${contact(100)}${contact(211)}
    <g shape-rendering="crispEdges">
      <path fill="#9bdad3" stroke="#184f62" d="M12 75h29v-2h9v4h6v-6h6v-3h13v4h4v7h12v-8h5v20h-5v-8H79v7h-4v4H62v-3h-6v-6h-6v4h-9v-2H12Z"/>
      ${repeat(7,4,()=>'<rect x="14" y="76" width="2" height="10" fill="#277977"/>')}
      <rect x="61" y="75" width="12" height="12" rx="4" fill="#226388"/>
      <path d="M104 68h8l11 13h74m-93 0h19m-19 13h8l11-13m61 0 12-13h11m-23 13 12 13h11m-10-13h10" fill="none" stroke="#385da3" stroke-width="4"/>
      <rect x="142" y="68" width="28" height="26" rx="10" fill="#abc7fa" stroke="#24447c"/>
      <rect x="150" y="75" width="12" height="12" rx="4" fill="#365991"/>
      <path d="M215 68h14l13 13h21m-48 0h27m-27 13h14l13-13m-13-13-6-10m6 36-6 10m32-23-5-15h-10m25 15h52" fill="none" stroke="#68529a" stroke-width="4"/>
      <rect x="255" y="63" width="36" height="36" rx="15" fill="#d0afe3" stroke="#553483"/>
      <rect x="265" y="73" width="16" height="16" rx="7" fill="#7956a6"/>
      <path fill="#68529a" d="M319 75l10 6-10 6Z"/>
    </g>
    <path d="M100 122h111m-55 0v9" fill="none" stroke="#8d510e"/>
    <g text-anchor="middle">
      <text x="156" y="147" font-weight="bold" fill="#7d470a">시냅스</text>
      <text x="170" y="169" font-size="12" fill="#314764">한 세포가 다음 세포에 신호를 건네는 곳</text>
    </g>`
  );
}
