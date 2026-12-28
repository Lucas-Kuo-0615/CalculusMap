import React,{useEffect,useState}from'react';
import {M,Reveal,PracticeProblem31,Proof31} from '../../../components/LessonComponents.jsx';

const base=import.meta.env.BASE_URL;
function FigureLogAbs(){const W=620,H=310,L=52,R=22,T=18,B=38,X=x=>L+(x+4)/8*(W-L-R),Y=y=>H-B-(y+3.2)/6.4*(H-T-B);const path=(fn,a,b)=>Array.from({length:500},(_,i)=>{const x=a+(b-a)*i/499,y=fn(x);return Number.isFinite(y)&&y>=-3.2&&y<=3.2?[X(x),Y(y)]:null}).reduce((o,p)=>{if(!p){o.pen=false;return o}o.d+=(o.pen?'L':'M')+p[0].toFixed(2)+','+p[1].toFixed(2);o.pen=true;return o},{d:'',pen:false}).d;return <div className="s31-figure"><svg viewBox="0 0 620 310" role="img" aria-label="ln absolute value x and its derivative 1 over x"><path d={`M${L} ${Y(0)}H${W-R} M${X(0)} ${T}V${H-B}`} stroke="#aab6c8" fill="none"/>{[-4,-2,2,4].map(v=><text key={v} x={X(v)} y={H-13} textAnchor="middle" fill="#8290a6" fontSize="11">{v}</text>)}<path d={path(x=>Math.log(Math.abs(x)),-4,-0.08)+' '+path(x=>Math.log(Math.abs(x)),0.08,4)} stroke="#4975d0" strokeWidth="3" fill="none"/><path d={path(x=>1/x,-4,-0.08)+' '+path(x=>1/x,0.08,4)} stroke="#d58b37" strokeWidth="2.7" fill="none" strokeDasharray="7 5"/><text x="430" y="42" fill="#4975d0" fontSize="13">f(x) = ln|x|</text><text x="430" y="62" fill="#b87527" fontSize="13">f′(x) = 1/x</text><text x={X(0)+8} y="32" fill="#65758e" fontSize="11">x = 0</text></svg><small>Figure 1｜藍線為 f，橘色虛線為 f′。當 x 接近 0 時，原函數變化非常陡峭，導數的絕對值也會變大；x=0 不屬於函數定義域。</small></div>}
function UploadedFigurePower(){return <div className="s31-figure"><img src={base+'images/Lesson-3.6.2-1.jpeg'} alt="Graph of x to the square root x and its derivative"/><small>Figure 2｜課本 Example 8：函數與導數的圖形比較。原函數的變化率由導數描述。</small></div>}
function UploadedFigureArctan(){return <div className="s31-figure"><img src={base+'images/Lesson-3.6.3-1.jpeg'} alt="Graph of arctangent x and its derivative"/><small>Figure 3｜反正切函數與其導數。函數持續遞增，而導數始終為正；當 x 向正、負無窮延伸時，導數逐漸趨近 0。</small></div>}
function Example36({title,question,children}){return <div className="s31-example"><div className="s31-example-title">{title}</div><div className="s31-question">{question}</div><Reveal label="Show hint"><p>先辨認函數的外層與內層，再選擇適合的微分法則。每一步都要說明使用的法則，以及內層導數從何而來。</p></Reveal><Reveal label="Show complete solution">{children}</Reveal></div>}
function PracticeProblems36(){const[problems,setProblems]=useState(null),[error,setError]=useState('');useEffect(()=>{let active=true;fetch(base+'data/practice-3.6.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(d=>{if(active)setProblems(d.problems||[])}).catch(e=>{if(active)setError(e.message)});return()=>{active=false}},[]);if(error)return <p className="s31-data-error">Practice Problems 載入失敗：{error}</p>;if(!problems)return <p className="s31-data-loading">Loading Practice Problems...</p>;return <>{problems.map(p=><PracticeProblem31 key={p.id} problem={p}/>)}</>}
function Section36(){return <div className="s31 s32 s34 s35 s36">
<section className="s31-part"><div className="s31-head"><span className="s31-square">0</span><div><h2>Log Property Review</h2><small>對數性質複習｜進入微分前的代數工具</small></div></div>
<p>在開始求對數函數的導數之前，先花一點時間複習對數的基本性質。這些性質本身不是微分公式，而是幫助我們重新整理函數的代數工具。尤其在後面的 Logarithmic Differentiation（對數微分法）中，我們會利用它們把複雜的乘法、除法與冪次改寫成比較容易微分的加法與常數倍。</p>
<p>先記得對數的意義：<M display={false} tex="\log_b x=y"/> 表示 <M display={false} tex="b^y=x"/>。以下公式的底數需滿足 <M display={false} tex="b>0"/> 且 <M display={false} tex="b\neq1"/>；對數內的數值必須為正。</p>
<div className="s31-review">
<div className="s31-proof"><h4>1. Product Property｜乘法變加法</h4><M tex="\boxed{\log_b(MN)=\log_b M+\log_b N}"/><p>為什麼乘法會變成加法？若令 <M display={false} tex="u=\log_b M"/>、<M display={false} tex="v=\log_b N"/>，就有 <M display={false} tex="M=b^u"/>、<M display={false} tex="N=b^v"/>。因此 <M display={false} tex="MN=b^u b^v=b^{u+v}"/>，依照對數定義，<M display={false} tex="\log_b(MN)=u+v"/>。這就是乘法公式的由來。</p><p><b>使用時機：</b>看到兩個或多個因式相乘，可以把它們拆成幾個對數相加。</p></div>
<div className="s31-proof"><h4>2. Quotient Property｜除法變減法</h4><M tex="\boxed{\log_b\left(\frac{M}{N}\right)=\log_b M-\log_b N}"/><p>這個性質來自指數的除法規則。沿用上面的表示法，<M display={false} tex="M/N=b^u/b^v=b^{u-v}"/>，所以取對數後就得到 <M display={false} tex="u-v"/>。注意分子、分母都必須為正，才能分別取實數對數。</p><p><b>使用時機：</b>看到分式，可以把分子對數與分母對數分開；分母那一項要記得是減號。</p></div>
<div className="s31-proof"><h4>3. Power Property｜指數移到前面</h4><M tex="\boxed{\log_b(M^r)=r\log_b M}"/><p>令 <M display={false} tex="u=\log_b M"/>，則 <M display={false} tex="M=b^u"/>。因此 <M display={false} tex="M^r=(b^u)^r=b^{ru}"/>，再取底數為 b 的對數，就得到 <M display={false} tex="ru"/>。這個性質讓根號與分數次方也容易處理，例如 <M display={false} tex="\log_b\sqrt{M}=\frac12\log_b M"/>。</p><p><b>使用時機：</b>看到根式或次方，可以先把指數移到對數前面，讓函數更容易微分。</p></div>
<div className="s31-proof"><h4>4. Change-of-Base Formula｜換底公式</h4><M tex="\boxed{\log_b M=\frac{\ln M}{\ln b}}"/><p>換底公式可以由對數定義推得。令 <M display={false} tex="y=\log_b M"/>，所以 <M display={false} tex="b^y=M"/>。兩邊取自然對數，得到 <M display={false} tex="y\ln b=\ln M"/>；再除以 <M display={false} tex="\ln b"/>，便得到換底公式。</p><p><b>使用時機：</b>當計算機或微分公式以自然對數 <M display={false} tex="\ln"/> 表示時，可以先將其他底數的對數換成自然對數。特別地，<M display={false} tex="\log_b x=\ln x/\ln b"/>，其中 <M display={false} tex="\ln b"/> 是常數。</p></div>
</div>
<div className="s31-callout"><small>READING GUIDE</small><strong>閱讀建議｜先整理，再微分</strong><p>讀完這四個性質後，試著自己把 <M display={false} tex="\ln\left(\frac{x^2\sqrt{x+1}}{(x+3)^4}\right)"/> 展開。你應該會得到 <M display={false} tex="2\ln x+\frac12\ln(x+1)-4\ln(x+3)"/>。這個練習正是下一個 Subheading「Logarithmic Differentiation」的核心準備：先用對數性質把乘除與冪次拆開，再逐項微分。</p></div>
<p>接下來我們會先推導對數函數本身的導數，再把剛複習的代數性質與微分法則結合起來。建議閱讀時特別留意兩件事：第一，對數性質負責整理函數；第二，Chain Rule 負責處理對數裡面仍然含有 x 的情況。兩者的工作不同，但經常需要一起使用。</p>
</section>
<section className="s31-part"><div className="s31-head"><span className="s31-square">1</span><div><h2>Derivatives of Logarithmic Functions</h2><small>對數函數的導數</small></div></div>
<p>在前面的章節，我們已經學過指數函數與對數函數互為反函數。既然指數函數可以微分，我們自然會想知道：它的反函數，也就是對數函數，導數應該如何求？這裡的關鍵工具是 Implicit Differentiation，因為我們可以先利用反函數關係，把對數改寫成指數方程式。</p>
<p>令 <M display={false} tex="y=\log_b x"/>。依照對數的定義，這代表 <M display={false} tex="b^y=x"/>。注意此處 y 是 x 的函數，所以對 x 微分時，左側必須使用 Chain Rule：</p>
<M tex="b^y\ln b\,\frac{dy}{dx}=1."/>
<p>由於 <M display={false} tex="b^y=x"/>，可將上式中的 <M display={false} tex="b^y"/> 換成 x，再除以 <M display={false} tex="x\ln b"/>，得到一般底數的對數導數公式：</p>
<Proof31 title="Logarithmic Derivative Rule"><M tex="\boxed{\frac{d}{dx}\log_b x=\frac{1}{x\ln b}},\qquad b>0,\ b\neq1,\ x>0."/><p>這個公式告訴我們，對數函數的導數與底數有關；底數越接近 1，分母中的 <M display={false} tex="\ln b"/> 也會影響斜率大小。</p></Proof31>
<p>其中最重要的特例是底數為 e 的 Natural Logarithm。因為 <M display={false} tex="\ln e=1"/>，公式會簡化成：</p><M tex="\boxed{\frac{d}{dx}\ln x=\frac1x},\qquad x>0."/>
<p>接下來，若對數裡面不是單純的 x，而是一個函數 <M display={false} tex="u=u(x)"/>，就必須再使用 Chain Rule。把外層看成 <M display={false} tex="\ln u"/>，其導數是 <M display={false} tex="1/u"/>；再乘上內層的導數 <M display={false} tex="u'"/>：</p><M tex="\boxed{\frac{d}{dx}\ln u=\frac{u'}{u}}."/>
<p>這個結果是本節最常使用的公式。請記得分母是原本的內層函數，分子則是內層函數的導數。</p>
<Example36 title="Example 1｜微分自然對數複合函數" question={<>Differentiate <M display={false} tex="y=\ln(x^3+1)"/>。</>}>
<p>先辨認外層是自然對數，內層是 <M display={false} tex="u=x^3+1"/>。使用 <M display={false} tex="(\ln u)'=u'/u"/>，而 <M display={false} tex="u'=3x^2"/>：</p><M tex="\begin{aligned}y'&=\frac{1}{x^3+1}\cdot 3x^2\\&=\boxed{\frac{3x^2}{x^3+1}}.\end{aligned}"/>
<p>分子中的 <M display={false} tex="3x^2"/> 不能省略，它正是 Chain Rule 要求我們乘上的內層導數。</p></Example36>
<Example36 title="Example 2｜對數與三角函數" question={<>求 <M display={false} tex="\frac{d}{dx}\ln(\sin x)"/>。</>}>
<p>把 <M display={false} tex="u=\sin x"/> 代入對數微分公式，先得到分母 <M display={false} tex="\sin x"/>，再乘上內層導數 <M display={false} tex="\cos x"/>：</p><M tex="\begin{aligned}\frac{d}{dx}\ln(\sin x)&=\frac{\cos x}{\sin x}\\&=\boxed{\cot x}.\end{aligned}"/>
<p>這個答案成立於 <M display={false} tex="\sin x>0"/> 的區間，因為原本的自然對數必須有正的輸入值。</p></Example36>
<Example36 title="Example 3｜對數作為內層函數" question={<>Differentiate <M display={false} tex="f(x)=\sqrt{\ln x}"/>。</>}>
<p>這次最外層是平方根，裡面才是自然對數。先使用 Power Rule 與 Chain Rule：</p><M tex="f'(x)=\frac12(\ln x)^{-1/2}\cdot\frac{d}{dx}(\ln x)."/>
<p>而 <M display={false} tex="\frac{d}{dx}\ln x=1/x"/>，所以：</p><M tex="\boxed{f'(x)=\frac{1}{2x\sqrt{\ln x}}}."/><p>原函數要有實數值，需 <M display={false} tex="\ln x\geq0"/>，也就是 <M display={false} tex="x\geq1"/>；導數公式的分母不能為 0，因此可微範圍為 <M display={false} tex="x>1"/>。</p></Example36>
<Example36 title="Example 4｜一般底數的對數" question={<>Differentiate <M display={false} tex="f(x)=\log_{10}(2+\sin x)"/>。</>}>
<p>這裡外層是底數 10 的對數，因此使用一般公式 <M display={false} tex="(\log_b u)'=u'/(u\ln b)"/>。內層 <M display={false} tex="u=2+\sin x"/> 的導數是 <M display={false} tex="\cos x"/>：</p><M tex="\boxed{f'(x)=\frac{\cos x}{(2+\sin x)\ln10}}."/><p>因為 <M display={false} tex="2+\sin x\geq1"/>，所以對數的輸入對所有實數 x 都是正的。</p></Example36>
<Example36 title="Example 5｜使用兩種方法微分對數" question={<>求 <M display={false} tex="\frac{d}{dx}\ln\left(\frac{x+1}{\sqrt{x^2-2}}\right)"/>，並比較兩種解法。</>}>
<p><b>方法一：直接使用 Chain Rule。</b> 令 <M display={false} tex="u=(x+1)/\sqrt{x^2-2}"/>，再使用 <M display={false} tex="(\ln u)'=u'/u"/>。這個方法需要先對分式使用 Quotient Rule，計算較長。</p>
<p><b>方法二：先使用 Logarithm Laws。</b> 利用商數與冪次的對數性質，把原式改寫：</p><M tex="\ln\left(\frac{x+1}{\sqrt{x^2-2}}\right)=\ln(x+1)-\frac12\ln(x^2-2)."/>
<p>逐項微分。第一項使用 Chain Rule，第二項也使用 Chain Rule：</p><M tex="\begin{aligned}f'(x)&=\frac1{x+1}-\frac12\cdot\frac{2x}{x^2-2}\\&=\boxed{\frac1{x+1}-\frac{x}{x^2-2}}.\end{aligned}"/>
<p>這個例子說明，對數法則不只是代數整理工具，也能讓微分計算更簡潔。原函數的定義域還要求分式為正，亦即 <M display={false} tex="x>\sqrt2"/>。</p></Example36>
<Example36 title="Example 6｜絕對值內的自然對數" question={<>Find <M display={false} tex="f'(x)"/> if <M display={false} tex="f(x)=\ln|x|"/>。</>}>
<p>絕對值讓函數在正、負兩側都有定義，但 x 不能等於 0。分兩種情況處理：</p><M tex="\ln|x|=\begin{cases}\ln x,&x>0,\\\ln(-x),&x<0.\end{cases}"/>
<p>當 <M display={false} tex="x>0"/>，直接微分得到 <M display={false} tex="1/x"/>。當 <M display={false} tex="x<0"/>，使用 Chain Rule 微分 <M display={false} tex="\ln(-x)"/>：</p><M tex="\frac{d}{dx}\ln(-x)=\frac1{-x}\cdot(-1)=\frac1x."/>
<p>兩側得到同一個公式，因此：</p><M tex="\boxed{\frac{d}{dx}\ln|x|=\frac1x},\qquad x\neq0."/>
<p>圖形也能檢查這個結果：當 x 靠近 0 時，<M display={false} tex="\ln|x|"/> 的曲線越來越陡，導數的絕對值也越來越大。</p><FigureLogAbs/></Example36>
</section>
<section className="s31-part"><div className="s31-head"><span className="s31-square">2</span><div><h2>Logarithmic Differentiation</h2><small>對數微分法</small></div></div>
<p>前面我們利用對數函數求導數；現在反過來，利用對數把複雜的函數整理成容易微分的形式。當函數包含多個因式相乘、相除，或變數同時出現在底數與指數時，直接套用 Product Rule、Quotient Rule 會非常冗長。取自然對數後，乘法會變成加法，除法會變成減法，冪次則可以移到前面，計算通常簡單許多。</p>
<p>假設 <M display={false} tex="y=f(x)"/> 且在考慮的區間內 y 不為 0。兩邊取自然對數：</p><M tex="\ln|y|=\ln|f(x)|."/>
<p>接著對 x 作隱函數微分。左側依照 Chain Rule 為 <M display={false} tex="y'/y"/>；右側則依照對數微分公式求導。最後解出 y′，再把 y 換回原函數。</p>
<div className="s31-callout"><small>METHOD OVERVIEW</small><strong>Logarithmic Differentiation｜三個步驟</strong><ol><li>對等式兩邊取自然對數，並使用剛複習的對數性質展開。乘法變加法、除法變減法，冪次則移到前面。</li><li>對兩邊作 Implicit Differentiation。因為 y 是 x 的函數，微分含 y 的項目時，必須使用 Chain Rule，將 y′ 一起乘上。</li><li>把含 y′ 的項目整理到同一邊，解出 y′；最後將 y 換回原本的函數，得到只含 x 的導數。</li></ol></div>
<p>前一部分教我們如何求出對數函數的導數；現在要進一步回答另一個問題：如果原函數本身是很複雜的乘積、商式，甚至底數與指數都含有 x，該怎麼辦？這時可以先取自然對數，利用 Subheading 0 的性質把乘除與冪次拆開，再進行微分。這種策略稱為 Logarithmic Differentiation。</p><p>課本 Example 7 的函數同時包含 x 的冪次、平方根形式與多項式的高次冪。若直接微分，必須反覆使用乘積法則與商數法則；以下示範如何先把它轉成加減的形式。</p>
<Example36 title="Example 7｜多項式、根式與冪次的乘除" question={<>Differentiate <M display={false} tex="y=\frac{x^{3/4}\sqrt{x^2+1}}{(3x+2)^5}"/>。</>}>
<p>先取自然對數。乘積變加法、分母變減法，平方根則寫成二分之一次方：</p><M tex="\ln y=\frac34\ln x+\frac12\ln(x^2+1)-5\ln(3x+2)."/>
<p>兩邊對 x 微分。左邊是 <M display={false} tex="y'/y"/>；右邊每一項分別使用 Chain Rule：</p><M tex="\frac{y'}y=\frac{3}{4x}+\frac{x}{x^2+1}-\frac{15}{3x+2}."/>
<p>最後兩邊乘上 y，再代回原函數：</p><M tex="\boxed{y'=\frac{x^{3/4}\sqrt{x^2+1}}{(3x+2)^5}\left(\frac{3}{4x}+\frac{x}{x^2+1}-\frac{15}{3x+2}\right)}."/>
<p>這裡的重點不是把答案通分成一個巨大分式，而是保留「原函數乘上一個較簡單的因子」這種清楚的結構。</p></Example36>
<Example36 title="Example 8｜底數與指數都是變數" question={<>Differentiate <M display={false} tex="y=x^{\sqrt{x}}"/>。</>}>
<p>這題不能直接使用一般 Power Rule，因為指數 <M display={false} tex="\sqrt{x}"/> 不是常數；也不能只使用指數函數法則，因為底數 x 也在變動。這正是 Logarithmic Differentiation 最適合的情況。</p>
<p>先取自然對數，利用 <M display={false} tex="\ln(a^b)=b\ln a"/>：</p><M tex="\ln y=\sqrt{x}\ln x."/>
<p>兩邊微分。左邊為 <M display={false} tex="y'/y"/>；右邊是兩個函數相乘，因此使用 Product Rule：</p><M tex="\frac{y'}y=\frac{\ln x}{2\sqrt{x}}+\sqrt{x}\cdot\frac1x=\frac{\ln x+2}{2\sqrt{x}}."/>
<p>乘回 y，得到：</p><M tex="\boxed{y'=x^{\sqrt{x}}\frac{\ln x+2}{2\sqrt{x}}},\qquad x>0."/>
<p>也可以把原式改寫成 <M display={false} tex="e^{\sqrt{x}\ln x}"/> 再使用 Chain Rule；結果會相同。課本圖形比較原函數與導數，幫助我們看出斜率如何隨 x 改變。</p><UploadedFigurePower/></Example36>
</section>
<section className="s31-part"><div className="s31-head"><span className="s31-square">3</span><div><h2>Derivatives of Inverse Trigonometric Functions</h2><small>反三角函數的導數</small></div></div>
<p>到目前為止，我們已經看到對數函數有兩種角色：它本身可以被微分，也可以作為整理複雜函數的工具。接下來要把 Implicit Differentiation 的技巧延伸到另一類反函數——反三角函數（Inverse Trigonometric Functions）。做法很相似：先把反函數關係改寫成一般三角函數方程式，再對兩邊微分。</p><p>前面兩個部分使用對數函數處理複雜的微分。現在把同樣的 Implicit Differentiation 技巧用在反三角函數上。反三角函數的定義是：輸入一個數值，輸出角度；若先把角度關係改寫成一般三角函數方程式，就能對兩邊微分並解出導數。</p>
<p>先看反正弦函數。令 <M display={false} tex="y=\sin^{-1}x"/>，依照反函數定義，等價於：</p><M tex="\sin y=x,\qquad -\frac\pi2<y<\frac\pi2."/>
<p>對 x 微分。左邊使用 Chain Rule，因為 y 是 x 的函數：</p><M tex="\cos y\,y'=1\quad\Longrightarrow\quad y'=\frac1{\cos y}."/>
<p>要把答案改寫成 x，利用恆等式 <M display={false} tex="\sin^2y+\cos^2y=1"/>。又因為 y 的範圍在 <M display={false} tex="(-\pi/2,\pi/2)"/>，所以 <M display={false} tex="\cos y>0"/>，必須取正平方根：</p><M tex="\cos y=\sqrt{1-\sin^2y}=\sqrt{1-x^2}."/>
<p>代回導數式，得到反正弦函數的導數：</p><M tex="\boxed{\frac{d}{dx}\sin^{-1}x=\frac1{\sqrt{1-x^2}}},\qquad -1<x<1."/>
<p>接著用相同方法推導反正切函數。令 <M display={false} tex="y=\tan^{-1}x"/>，因此 <M display={false} tex="\tan y=x"/>。兩邊微分：</p><M tex="\sec^2y\,y'=1\quad\Longrightarrow\quad y'=\frac1{\sec^2y}."/>
<p>利用 <M display={false} tex="\sec^2y=1+\tan^2y"/>，並以 <M display={false} tex="\tan y=x"/> 代換：</p><M tex="\boxed{\frac{d}{dx}\tan^{-1}x=\frac1{1+x^2}}."/>
<p>這兩個最常用的公式都已經推導完成。其餘四個反三角函數的導數可以整理如下；它們可由相同的隱函數微分步驟推得，並需留意各反函數的定義域限制。</p>
<div className="s31-review"><h4>Derivatives of Inverse Trigonometric Functions</h4><M tex="\begin{aligned}\frac{d}{dx}\sin^{-1}x&=\frac1{\sqrt{1-x^2}}\\[4pt]\frac{d}{dx}\cos^{-1}x&=-\frac1{\sqrt{1-x^2}}\\[4pt]\frac{d}{dx}\tan^{-1}x&=\frac1{1+x^2}\\[4pt]\frac{d}{dx}\cot^{-1}x&=-\frac1{1+x^2}\\[4pt]\frac{d}{dx}\sec^{-1}x&=\frac1{|x|\sqrt{x^2-1}}\\[4pt]\frac{d}{dx}\csc^{-1}x&=-\frac1{|x|\sqrt{x^2-1}}\end{aligned}"/></div>
<Example36 title="Example 9(a)｜反正弦函數的倒數" question={<>Differentiate <M display={false} tex="y=\frac1{\sin^{-1}x}"/>。</>}>
<p>先把函數寫成 <M display={false} tex="(\sin^{-1}x)^{-1}"/>，使用 Chain Rule。外層倒數的導數帶來負二次方，內層反正弦的導數則使用剛剛推導的公式：</p><M tex="\begin{aligned}y'&=-(\sin^{-1}x)^{-2}\cdot\frac1{\sqrt{1-x^2}}\\&=\boxed{-\frac1{(\sin^{-1}x)^2\sqrt{1-x^2}}}.\end{aligned}"/>
</Example36>
<Example36 title="Example 9(b)｜乘積法則與反正切" question={<>Differentiate <M display={false} tex="f(x)=x\arctan(\sqrt{x})"/>。</>}>
<p>這是兩個函數相乘，所以先使用 Product Rule：第一項保留 x，乘上第二項的導數；第二項保留反正切函數，再乘上 x 的導數 1。</p><M tex="f'(x)=\arctan(\sqrt{x})+x\frac{d}{dx}\arctan(\sqrt{x})."/>
<p>對第二項使用 Chain Rule。反正切外層導數為 <M display={false} tex="1/(1+u^2)"/>，內層 <M display={false} tex="u=\sqrt{x}"/> 的導數為 <M display={false} tex="1/(2\sqrt{x})"/>：</p><M tex="\begin{aligned}f'(x)&=\arctan(\sqrt{x})+x\frac1{1+(\sqrt{x})^2}\cdot\frac1{2\sqrt{x}}\\&=\boxed{\arctan(\sqrt{x})+\frac{\sqrt{x}}{2(1+x)}}.\end{aligned}"/>
</Example36>
<Example36 title="Example 10｜反正割函數與 Chain Rule" question={<>Differentiate <M display={false} tex="t(x)=\sec^{-1}(x^2)"/>。</>}>
<p>外層是反正割函數，內層是 <M display={false} tex="u=x^2"/>。使用反正割導數公式，再乘上內層導數 <M display={false} tex="2x"/>。由於反正割公式含有絕對值，這裡必須保留：</p><M tex="\begin{aligned}t'(x)&=\frac{1}{|x^2|\sqrt{(x^2)^2-1}}\cdot2x\\&=\boxed{\frac{2}{x\sqrt{x^4-1}}},\qquad |x|>1.\end{aligned}"/>
<p>最後一步使用 <M display={false} tex="|x^2|=x^2"/>，因為平方值不會是負數。定義域也要求 <M display={false} tex="x^2>1"/>，所以 <M display={false} tex="|x|>1"/>。</p></Example36>
<p>Figure 3 把反正切函數與它的導數放在一起。藍色原函數始終遞增，橘色導數曲線則始終在 x 軸上方，表示斜率永遠為正；當 x 的絕對值越來越大，導數逐漸接近 0，對應到反正切曲線逐漸變平。</p><UploadedFigureArctan/>
</section>
<section className="s31-part"><div className="s31-head"><span className="s31-square">4</span><div><h2>Section Review</h2><small>本節總整理與自我檢查</small></div></div>
<h3>核心公式</h3><M tex="\frac{d}{dx}\log_b u=\frac{u'}{u\ln b}"/><M tex="\frac{d}{dx}\ln|u|=\frac{u'}u\quad(u\neq0)"/><M tex="\frac{d}{dx}\sin^{-1}u=\frac{u'}{\sqrt{1-u^2}}"/><M tex="\frac{d}{dx}\tan^{-1}u=\frac{u'}{1+u^2}"/>
<div className="s31-review"><div className="s31-proof"><h4>解題流程一｜對數函數</h4><p>先確認底數與對數內部的函數。若是 <M display={false} tex="\ln u"/>，答案是 <M display={false} tex="u'/u"/>；若是一般底數 <M display={false} tex="\log_bu"/>，分母還要乘上 <M display={false} tex="\ln b"/>。若有絕對值，確認內部不等於 0。</p></div><div className="s31-proof"><h4>解題流程二｜Logarithmic Differentiation</h4><p>當底數與指數同時變動，或乘除與冪次組合得很複雜時，先對兩邊取自然對數，再用對數法則展開。接著隱函數微分，最後解出 y′ 並代回 y。</p></div><div className="s31-proof"><h4>解題流程三｜反三角函數</h4><p>先辨認反三角函數的種類，再套用對應導數公式。若輸入不是單純的 x，必須乘上內層導數；若題目是乘積，先用 Product Rule，再處理其中的 Chain Rule。</p></div></div>
<p>最後檢查：是否乘上內層導數？是否保留定義域限制？使用 Logarithmic Differentiation 時，是否把 y′ 解出並代回原函數？</p>
</section>
<section className="s31-part"><div className="s31-head"><span className="s31-square">5</span><div><h2>Practice Problems</h2><small>練習題｜本節核心技巧</small></div></div><p>這是一題 Mock Question，涵蓋反三角函數與 Chain Rule。請先自行計算，再展開提示與答案核對。</p><PracticeProblems36/></section>
</div>}
export default Section36;
