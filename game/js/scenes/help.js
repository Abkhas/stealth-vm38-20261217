// Help overlay: the loop in six plain lines. Press H.
CELLAR.drawHelp = function (ctx, state) {
  ctx.fillStyle = 'rgba(44,30,16,.88)';
  ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#fff6e0';
  CELLAR.roundRect(ctx, 162, 110, 700, 420, 16); ctx.fill();
  ctx.fillStyle = '#33200c';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText('HOW TO STEAL A CHEESE WHEEL', 212, 168);
  const lines = [
    '1. Ride the lantern shade — inside the blue band you are hidden.',
    '2. The ghost bracket shows where shade lands in 3.1 s. Plan on it.',
    '3. Cats show name, suspicion % and turn timer. 78% = near miss.',
    '4. A near-miss cat remembers: +18% patrol speed next round.',
    '5. BANK $720 safe at the mouse hole, or CARRY $1,260 out the flap.',
    '6. Seen? Flap seals 8 s. Hide in shade, cool down, try again.',
    'Tools: Q crumb -$25 · F bell muffler -$75 · E flour veil -$90.'
  ];
  ctx.font = '19px Georgia, serif';
  lines.forEach(function (line, i) { ctx.fillText(line, 212, 222 + i * 42); });
};
