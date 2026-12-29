const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/dukaankit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
ok($('stSales').textContent.includes('2,100'),'sales '+$('stSales').textContent);
ok($('stExp').textContent.includes('1,060'),'exp');
ok($('stUdhaar').textContent.includes('1,170'),'udhaar');
ok($('stLow').textContent==='3','low 3');
ok(d.querySelectorAll('#entryList .entry').length===4,'4 entries');
ok($('dayVerdict').textContent.includes('1,040'),'net 1040');
ok($('closeVerdict').textContent.includes('1,680'),'expected 1680 '+$('closeVerdict').textContent);
ok(d.querySelectorAll('.cust').length===3,'3 cust');
ok(d.querySelectorAll('.stockitem').length===6,'6 stock');
ok($('stockVerdict').textContent.includes('9,204'),'stock value');
ok($('weekVerdict').textContent.includes('27,120'),'week sales '+$('weekVerdict').textContent);
ok($('weekVerdict').textContent.includes('10,460'),'week exp');
ok($('marginVerdict').textContent.includes('11.6%'),'margin');
ok($('marginVerdict').textContent.includes('300'),'margin day');
ok($('gstVerdict').textContent.includes('1,000')&&$('gstVerdict').textContent.includes('180'),'gst');
// add sale
$('eLabel').value='Test sale';$('eAmt').value='500';$('eMode').value='Cash';$('addEntry').click();
ok($('stSales').textContent.includes('2,600'),'after sale');
ok($('closeVerdict').textContent.includes('2,180'),'expected after sale');
// add expense via seg
d.querySelector('#typeSeg [data-t="expense"]').click();
$('eLabel').value='Test exp';$('eAmt').value='200';$('addEntry').click();
ok($('stExp').textContent.includes('1,260'),'after exp');
// invalid entry
$('eLabel').value='';$('eAmt').value='';$('addEntry').click();
ok(d.querySelectorAll('#entryList .entry').length===6,'invalid not added');
// close exact: expected 1500+1740-1260=1980
$('countedCash').value='1980';$('closeDay').click();
ok($('closeVerdict').textContent.includes('Exact'),'close exact '+$('closeVerdict').textContent);
ok($('closingList').textContent.includes('exact'),'closing saved');
// udhaar give/got first customer
const give=d.querySelector('[data-give]'),cid=give.dataset.give;
$('amt-'+cid).value='150';give.click();
ok($('stUdhaar').textContent.includes('1,320'),'udhaar after give '+$('stUdhaar').textContent);
$('amt-'+cid).value='1000';d.querySelector('[data-got="'+cid+'"]').click();
ok($('stUdhaar').textContent.includes('320'),'udhaar floored, only sunita');
// add customer
$('cName').value='New Person';$('cBal').value='200';$('addCust').click();
ok(d.querySelectorAll('.cust').length===4,'cust added');
ok($('stUdhaar').textContent.includes('520'),'udhaar 520');
// stock inc/dec: tea 2 -> dec to1, inc...
const dec=d.querySelectorAll('[data-dec]')[5];dec.click();
ok(d.querySelectorAll('.stockitem')[5].textContent.includes('1'),'tea dec');
d.querySelectorAll('[data-inc]')[5].click();d.querySelectorAll('[data-inc]')[5].click();d.querySelectorAll('[data-inc]')[5].click();d.querySelectorAll('[data-inc]')[5].click();
ok($('stLow').textContent==='2','tea restocked low=2 '+$('stLow').textContent);
// add stock
$('sName').value='Biscuits';$('sQty').value='10';$('sLow').value='2';$('sCost').value='8';$('sSell').value='10';$('addStock').click();
ok(d.querySelectorAll('.stockitem').length===7,'stock added');
// margin/gst change
$('mCost').value='100';$('mSell').value='80';fire($('mSell'));
ok($('marginVerdict').textContent.includes('loses'),'margin loss');
$('gAmt').value='1050';$('gRate').value='5';fire($('gAmt'));
ok($('gstVerdict').textContent.includes('1,000')&&$('gstVerdict').textContent.includes('50'),'gst 5%');
// delete entry
d.querySelector('[data-del-entry]').click();
ok(d.querySelectorAll('#entryList .entry').length===5,'entry deleted');
// persistence
ok(!!dom.window.localStorage.getItem('dukaankit_v1'),'localstorage');
// intro skip + coach
$('intro').click();
ok($('coach').classList.contains('show'),'coach shows');
$('coachNext').click();$('coachNext').click();$('coachNext').click();
ok(!$('coach').classList.contains('show'),'coach ends');
// remove samples
$('removeSamples').click();
ok($('stSales').textContent.includes('₹0'),'samples removed');
ok(d.querySelectorAll('.cust').length===0,'cust cleared');
const real=errors.filter(e=>!/canvas|getContext|Not implemented/i.test(e));
ok(real.length===0,'no js errors: '+real.join(';'));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
