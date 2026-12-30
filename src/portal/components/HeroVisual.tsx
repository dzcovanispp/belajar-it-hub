export default function HeroVisual() {
  return (
    <div
      className="fade-up relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]"
      style={{ animationDelay: '180ms' }}
      aria-hidden="true"
    >
      {/* Semburat cahaya lembut di belakang kartu */}
      <div className="aura-pulse pointer-events-none absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_50%_45%,rgba(96,165,250,0.22),rgba(124,58,237,0.16)_45%,transparent_72%)] blur-2xl" />

      {/* Jejak PCB tipis di belakang kartu */}
      <svg
        viewBox="0 0 380 250"
        fill="none"
        className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[340px] -translate-x-1/2 -translate-y-1/2 sm:w-[380px]"
      >
        <g stroke="#60A5FA" strokeOpacity="0.32" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
          {/* kanan atas */}
          <path d="M 312 38 L 330 20 L 370 20" />
          <circle cx="370" cy="20" r="2.4" fill="#60A5FA" fillOpacity="0.5" stroke="none" />
          {/* kiri atas, bercabang */}
          <path d="M 68 62 L 44 62 L 26 80 L 26 104" />
          <path d="M 44 62 L 44 40 L 30 26" />
          <circle cx="26" cy="104" r="2.4" fill="#60A5FA" fillOpacity="0.5" stroke="none" />
          <circle cx="30" cy="26" r="2.4" fill="#60A5FA" fillOpacity="0.5" stroke="none" />
          {/* kiri bawah */}
          <path d="M 100 214 L 82 232 L 44 232" />
          <circle cx="44" cy="232" r="2.4" fill="#60A5FA" fillOpacity="0.5" stroke="none" />
        </g>
        <g stroke="#A78BFA" strokeOpacity="0.34" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
          {/* kanan bawah */}
          <path d="M 320 168 L 340 188 L 340 214 L 356 230" />
          <circle cx="356" cy="230" r="2.4" fill="#A78BFA" fillOpacity="0.55" stroke="none" />
          {/* kiri tengah */}
          <path d="M 66 132 L 40 158 L 40 180" />
          <circle cx="40" cy="180" r="2.4" fill="#A78BFA" fillOpacity="0.55" stroke="none" />
        </g>
        {/* via tembus dua sisi */}
        <circle cx="44" cy="40" r="3" stroke="#A78BFA" strokeOpacity="0.4" strokeWidth="1.1" />
        <circle cx="340" cy="188" r="3" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.1" />
      </svg>

      {/* Kartu kode mini berbingkai gradasi emas-biru tipis */}
      <div className="code-frame relative mx-auto w-[272px] rounded-2xl bg-gradient-to-br from-gold/85 via-cpp/40 to-violet-400/70 p-[1.5px] shadow-[0_34px_60px_-32px_rgba(0,0,0,0.85)]">
        <div className="overflow-hidden rounded-[calc(1rem-1.5px)] bg-code-bg">
          {/* Bar judul ala editor */}
          <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[11px] font-medium text-code-dim">
              main.cpp / main.py
            </span>
          </div>

          <div className="grid px-4 py-3.5 font-mono text-[11.5px] leading-[1.7]">
            {/* Cuplikan C++ */}
            <div className="snippet-a col-start-1 row-start-1 whitespace-pre text-code-ink">
              <div>
                <span className="text-code-num">#include</span> &lt;iostream&gt;
              </div>
              <div>
                <span className="text-code-kw">int</span> main() {'{'}
              </div>
              <div>
                {'  '}std::cout &lt;&lt;{' '}
                <span className="text-code-str">"Halo, IoT!"</span>;
              </div>
              <div>
                {'  '}
                <span className="text-code-kw">return</span> 0;
              </div>
              <div>{'}'}</div>
            </div>

            {/* Cuplikan Python */}
            <div className="snippet-b col-start-1 row-start-1 whitespace-pre text-code-ink">
              <div>
                suhu = <span className="text-code-num">27.5</span>
              </div>
              <div>
                <span className="text-code-kw">if</span> suhu &gt;{' '}
                <span className="text-code-num">30</span>:
              </div>
              <div>
                {'    '}print(<span className="text-code-str">"Panas!"</span>)
              </div>
              <div>
                print(<span className="text-code-str">"Sistem siap"</span>)
              </div>
              <div className="text-code-dim"># cek sensor</div>
            </div>
          </div>

          {/* Bar output ala terminal, ikut berganti sesuai cuplikan */}
          <div className="relative min-h-[31px] border-t border-white/10 px-4 py-2 font-mono text-[11px] leading-[1.5]">
            <div className="snippet-a absolute inset-x-4 top-2 flex items-center gap-1.5 text-code-dim">
              <span className="text-gold/80">&gt;</span>
              <span className="text-code-ink">Halo, IoT!</span>
            </div>
            <div className="snippet-b absolute inset-x-4 top-2 flex items-center gap-1.5 text-code-dim">
              <span className="text-gold/80">&gt;</span>
              <span className="text-code-ink">Sistem siap</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
