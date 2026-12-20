import React from 'react';
import {M,Reveal,Proof31} from '../../../components/LessonComponents.jsx';

function LimitFigure(){return <div className="s31-figure s33-limit-figure"><svg viewBox="0 0 520 300" role="img" aria-label="單位圓幾何圖：AB 小於弧 AC 小於 CD"><path d="M60 245H480" stroke="#26364e" strokeWidth="3" fill="none"/><path d="M60 245L400 121.3" stroke="#26364e" strokeWidth="3" fill="none"/><path d="M400 121.3V245" stroke="#26364e" strokeWidth="3" fill="none"/><path d="M379.8 128.7V245" stroke="#26364e" strokeWidth="3" fill="none"/><path d="M60 245A340 340 0 0 1 379.8 128.7" stroke="#4975d0" strokeWidth="4" fill="none"/><path d="M379.8 128.7L400 121.3" stroke="#26364e" strokeWidth="2" fill="none"/><path d="M60 245L379.8 128.7" stroke="#26364e" strokeWidth="2" fill="none"/><path d="M60 245H400" stroke="#26364e" strokeWidth="2" fill="none"/><circle cx="60" cy="245" r="3.5" fill="#26364e"/><circle cx="379.8" cy="128.7" r="3.5" fill="#26364e"/><circle cx="379.8" cy="245" r="3.5" fill="#26364e"/><circle cx="400" cy="245" r="3.5" fill="#26364e"/><circle cx="400" cy="121.3" r="3.5" fill="#26364e"/><text x="39" y="271" fill="#26364e">O</text><text x="366" y="113" fill="#26364e">A</text><text x="365" y="272" fill="#26364e">B</text><text x="405" y="272" fill="#26364e">C</text><text x="408" y="120" fill="#26364e">D</text><text x="112" y="234" fill="#26364e">x</text></svg></div>}

function Section33(){return <div className="s31 s32 s33">
<section className="s31-part">
<div className="s31-head"><span className="s31-square">1</span><div><h2>Derivatives of Trigonometric Functions</h2><small>三角函數的導數</small></div></div>
<p>本節所有角度 x 均以弧度（radians）表示。弧度制是本節導數公式成立的關鍵；若使用角度制，公式會多出單位換算因子。</p>
<p>從導數定義推導正弦與餘弦的導數時，會用到兩個重要極限。本節先引用，並在後面的「Two Special Trigonometric Limits」證明：</p>
<M tex="\lim_{h\to0}\frac{\sin h}{h}=1,\qquad \lim_{h\to0}\frac{\cos h-1}{h}=0."/>
<Proof31 title="正弦函數的導數｜由導數定義推導"><p>令 <M display={false} tex="f(x)=\sin x"/>，使用導數定義與正弦和角公式：</p><M tex="\begin{aligned}f'(x)&=\lim_{h\to0}\frac{\sin(x+h)-\sin x}{h}\\&=\lim_{h\to0}\left[\sin x\frac{\cos h-1}{h}+\cos x\frac{\sin h}{h}\right]\\&=\sin x(0)+\cos x(1)=\cos x.\end{aligned}"/><p>因此 <M display={false} tex="(\sin x)'=\cos x"/>。</p></Proof31>
<Proof31 title="餘弦函數的導數｜由導數定義推導"><p>令 <M display={false} tex="g(x)=\cos x"/>，使用餘弦和角公式：</p><M tex="\begin{aligned}g'(x)&=\lim_{h\to0}\frac{\cos(x+h)-\cos x}{h}\\&=\lim_{h\to0}\left[\cos x\frac{\cos h-1}{h}-\sin x\frac{\sin h}{h}\right]\\&=\cos x(0)-\sin x(1)=-\sin x.\end{aligned}"/><p>因此 <M display={false} tex="(\cos x)'=-\sin x"/>。</p></Proof31>
<h3>正切與餘切：使用商數法則（Quotient Rule）</h3>
<Proof31 title="正切函數的導數"><M tex="\begin{aligned}(\tan x)'&=\left(\frac{\sin x}{\cos x}\right)'\\&=\frac{\cos x\cos x-\sin x(-\sin x)}{\cos^2x}\\&=\frac{\cos^2x+\sin^2x}{\cos^2x}=\sec^2x.\end{aligned}"/><p>使用 <M display={false} tex="\sin^2x+\cos^2x=1"/>；原函數要求 <M display={false} tex="\cos x\ne0"/>，即 <M display={false} tex="x\ne\frac{\pi}{2}+k\pi,\ k\in\mathbb Z"/>。</p></Proof31>
<Proof31 title="餘切函數的導數"><M tex="\begin{aligned}(\cot x)'&=\left(\frac{\cos x}{\sin x}\right)'\\&=\frac{\sin x(-\sin x)-\cos x\cos x}{\sin^2x}\\&=\frac{-\sin^2x-\cos^2x}{\sin^2x}=-\csc^2x.\end{aligned}"/><p>原函數要求 <M display={false} tex="\sin x\ne0"/>，即 <M display={false} tex="x\ne k\pi,\ k\in\mathbb Z"/>。</p></Proof31>
<h3>六個三角函數的導數公式</h3><div className="s31-formula-list"><M tex="\frac{d}{dx}(\sin x)=\cos x\qquad\frac{d}{dx}(\cos x)=-\sin x"/><M tex="\frac{d}{dx}(\tan x)=\sec^2x\qquad\frac{d}{dx}(\cot x)=-\csc^2x"/><M tex="\frac{d}{dx}(\sec x)=\sec x\tan x\qquad\frac{d}{dx}(\csc x)=-\csc x\cot x"/></div>
<p>課本提醒：負號出現在「餘函數」（cofunctions）的導數，也就是 cosine、cosecant、cotangent。可以記成「餘函數都要加負號」：<M display={false} tex="(\cos x)'=-\sin x"/>、<M display={false} tex="(\csc x)'=-\csc x\cot x"/>、<M display={false} tex="(\cot x)'=-\csc^2x"/>。不要把口訣套用到 sin、tan、sec。</p>
<div className="s31-example"><div className="s31-example-title">Example 1｜乘積法則</div><div className="s31-question">Differentiate <M display={false} tex="y=x^2\sin x"/>。</div><Reveal label="Show hint"><p>使用乘積法則。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}\frac{dy}{dx}&=x^2\frac{d}{dx}(\sin x)+\sin x\frac{d}{dx}(x^2)\\&=x^2\cos x+2x\sin x.\end{aligned}"/></Reveal></div>
</section>

<section className="s31-part">
<div className="s31-head"><span className="s31-square">2</span><div><h2>Applications of Trigonometric Derivatives</h2><small>三角函數導數的應用｜</small></div></div>

<div className="s31-example"><div className="s31-example-title">Example 2｜水平切線</div><div className="s31-question">Differentiate <M display={false} tex="f(x)=\frac{\sec x}{1+\tan x}"/>。函數圖形在哪些 x 值有水平切線？</div><Reveal label="Show hint"><p>使用商數法則與 <M display={false} tex="\sec^2x=\tan^2x+1"/>。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}f'(x)&=\frac{(1+\tan x)\sec x\tan x-\sec x\sec^2x}{(1+\tan x)^2}\\&=\frac{\sec x(\tan x+\tan^2x-\sec^2x)}{(1+\tan x)^2}\\&=\frac{\sec x(\tan x-1)}{(1+\tan x)^2}.\end{aligned}"/><Example2Figure/><p>令 <M display={false} tex="f'(x)=0"/>，得 <M display={false} tex="\tan x=1"/>，因此 <M display={false} tex="x=\frac{\pi}{4}+n\pi,\ n\in\mathbb Z"/>，並須排除原函數未定義處。</p></Reveal></div>
<div className="s31-example"><div className="s31-example-title">Example 3｜簡諧運動</div><div className="s31-question">物體連接在垂直彈簧末端，從平衡位置向下拉 4 cm 後於 t=0 放開。取向下為正，位置為 <M display={false} tex="s=f(t)=4\cos t"/>。求速度、加速度並分析運動。</div><Reveal label="Show hint"><p>速度為位置的一階導數，加速度為速度的導數。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}v(t)&=\frac{ds}{dt}=4\frac{d}{dt}(\cos t)=-4\sin t,\\a(t)&=\frac{dv}{dt}=-4\frac{d}{dt}(\sin t)=-4\cos t.\end{aligned}"/><p>物體在 s=4 cm 與 s=−4 cm 之間振盪，週期為 <M display={false} tex="2\pi"/>。速率 <M display={false} tex="|v|=4|\sin t|"/> 在通過平衡位置 s=0 時最大，在最高點與最低點為 0；加速度大小在兩端點最大。</p></Reveal></div>
<div className="s31-example"><div className="s31-example-title">Example 4｜高階導數循環</div><div className="s31-question">求 <M display={false} tex="\cos x"/> 的第 27 階導數。</div><Reveal label="Show hint"><p>連續微分並觀察四階循環。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}f(x)&=\cos x&f'(x)&=-\sin x\\f''(x)&=-\cos x&f'''(x)&=\sin x\\f^{(4)}(x)&=\cos x.\end{aligned}"/><p>因為 <M display={false} tex="27=24+3"/>，所以 <M display={false} tex="f^{(27)}(x)=\sin x"/>。</p></Reveal></div>
</section>

<section className="s31-part">
<div className="s31-head"><span className="s31-square">3</span><div><h2>Two Special Trigonometric Limits</h2><small>兩個特殊三角函數極限</small></div></div>
<h3>第一個特殊極限</h3><M tex="\boxed{\lim_{x\to0}\frac{\sin x}{x}=1}"/>
<p>先假設 <M display={false} tex="0&lt;x&lt;\frac{\pi}{2}"/>。在半徑為 1 的單位圓中，中心角為 x，依弧度定義弧長 AB=x。圖 6(a) 的幾何關係給出弦長小於弧長、弧長小於切線段長，因此</p>
<LimitFigure/><M tex="\sin x&lt;x&lt;\tan x."/>
<p>除以正數 sin x 並整理：</p><M tex="\cos x&lt;\frac{\sin x}{x}&lt;1."/>
<p>當 x→0⁺，左右兩端皆趨近 1，依夾擠定理（Squeeze Theorem），右極限為 1。又 sin x/x 是偶函數，故左極限相同。</p>
<Proof31 title="夾擠定理"><M tex="\lim_{x\to0^+}\cos x=1=\lim_{x\to0^+}1\quad\Longrightarrow\quad\lim_{x\to0^+}\frac{\sin x}{x}=1."/><p>因為 <M display={false} tex="\frac{\sin(-x)}{-x}=\frac{\sin x}{x}"/>，函數為偶函數，左右極限相等。</p></Proof31>
<h3>第二個特殊極限</h3><M tex="\boxed{\lim_{x\to0}\frac{\cos x-1}{x}=0}"/>
<p>分子、分母同乘共軛式 cos x+1，再使用平方恆等式及第一個特殊極限：</p>
<Proof31 title="利用共軛式證明"><M tex="\begin{aligned}\lim_{x\to0}\frac{\cos x-1}{x}&=\lim_{x\to0}\frac{(\cos x-1)(\cos x+1)}{x(\cos x+1)}\\&=\lim_{x\to0}\frac{\cos^2x-1}{x(\cos x+1)}\\&=-\lim_{x\to0}\left(\frac{\sin x}{x}\right)\left(\frac{\sin x}{\cos x+1}\right)=0.\end{aligned}"/></Proof31>
</section>

<section className="s31-part">
<div className="s31-head"><span className="s31-square">4</span><div><h2>Applications of Special Limits</h2><small>特殊極限的應用｜</small></div></div>
<div className="s31-example"><div className="s31-example-title">Example 5｜正弦極限伸縮</div><div className="s31-question">求 <M display={false} tex="\lim_{x\to0}\frac{\sin 7x}{4x}"/>。</div><Reveal label="Show hint"><p>乘除以 7，湊出 sin(7x)/(7x)。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}\lim_{x\to0}\frac{\sin 7x}{4x}&=\frac74\lim_{x\to0}\frac{\sin 7x}{7x}\\&=\frac74\cdot1=\frac74.\end{aligned}"/></Reveal></div>
<div className="s31-example"><div className="s31-example-title">Example 6｜餘切與特殊極限</div><div className="s31-question">求 <M display={false} tex="\lim_{x\to0}x\cot x"/>。</div><Reveal label="Show hint"><p>使用 <M display={false} tex="\cot x=\frac{\cos x}{\sin x}"/>。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}\lim_{x\to0}x\cot x&=\lim_{x\to0}\frac{x\cos x}{\sin x}\\&=\frac{\lim_{x\to0}\cos x}{\lim_{x\to0}(\sin x/x)}\\&=\frac{\cos0}{1}=1.\end{aligned}"/></Reveal></div>
<div className="s31-example"><div className="s31-example-title">Example 7｜兩個特殊極限組合</div><div className="s31-question">求 <M display={false} tex="\lim_{x\to0}\frac{\cos x-1}{\sin x}"/>。</div><Reveal label="Show hint"><p>分子、分母同除以 x。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}\lim_{x\to0}\frac{\cos x-1}{\sin x}&=\frac{\lim_{x\to0}\frac{\cos x-1}{x}}{\lim_{x\to0}\frac{\sin x}{x}}\\&=\frac01=0.\end{aligned}"/></Reveal></div>
</section>

<section className="s31-part">
<div className="s31-head"><span className="s31-square">5</span><div><h2>Section Review</h2><small>本節總整理與自我檢查</small></div></div>
<h3>六個三角函數導數公式</h3><div className="s31-formula-list"><M tex="(\sin x)'=\cos x\qquad(\cos x)'=-\sin x"/><M tex="(\tan x)'=\sec^2x\qquad(\cot x)'=-\csc^2x"/><M tex="(\sec x)'=\sec x\tan x\qquad(\csc x)'=-\csc x\cot x"/></div>
<h3>弧度制與適用條件</h3><ul><li>公式假設 x 以弧度表示；弧度制是兩個特殊極限成立的基礎。</li><li>sin、cos 對所有實數有定義，導數公式亦對所有實數成立。</li><li>tan、sec 要求 cos x≠0，即 <M display={false} tex="x\ne\frac{\pi}{2}+k\pi"/>。</li><li>cot、csc 要求 sin x≠0，即 <M display={false} tex="x\ne k\pi"/>，k∈Z。</li></ul>
<h3>兩個特殊極限</h3><M tex="\lim_{x\to0}\frac{\sin x}{x}=1\qquad\lim_{x\to0}\frac{\cos x-1}{x}=0"/>
<h3>常見錯誤與檢查</h3><ul><li>記住「餘函數都要加負號」：cos、cot、csc 的導數有負號。</li><li>確認角度使用 radians，不要將角度制直接代入公式。</li><li>商數法則分子是「分母乘分子導數，減分子乘分母導數」。</li><li>先檢查原函數的分母是否為 0；化簡不能擴大原函數定義域。</li><li>使用 sin(kx)/(kx)→1 時，確認 kx→0 並正確提出係數。</li><li>極限化簡後，檢查是否出現兩個特殊極限的標準形式。</li></ul>
</section>
<section className="s31-part"><div className="s31-head"><span className="s31-square">6</span><div><h2>Mock Practice Problem</h2><small>模擬練習｜先獨立完成，再展開提示與解答</small></div></div><div className="s31-example"><div className="s31-example-title">Practice 1｜綜合應用</div><div className="s31-question">設 <M display={false} tex="f(x)=\frac{\sin x}{1+\cos x}"/>。<br/>(a) 求 <M display={false} tex="f'(x)"/>。<br/>(b) 求 <M display={false} tex="\lim_{x\to0}\frac{f(x)}{x}"/>。</div><Reveal label="Show hint"><p>(a) 使用商數法則並化簡。(b) 改寫成 <M display={false} tex="\frac{\sin x}{x}\cdot\frac{1}{1+\cos x}"/>。</p></Reveal><Reveal label="Show complete solution"><M tex="\begin{aligned}f'(x)&=\frac{(1+\cos x)\cos x+\sin^2x}{(1+\cos x)^2}\\&=\frac{1+\cos x}{(1+\cos x)^2}=\frac{1}{1+\cos x}.\end{aligned}"/><M tex="\begin{aligned}\lim_{x\to0}\frac{f(x)}{x}&=\lim_{x\to0}\left(\frac{\sin x}{x}\cdot\frac{1}{1+\cos x}\right)\\&=1\cdot\frac12=\frac12.\end{aligned}"/></Reveal></div></section>
</div>}
export default Section33;
