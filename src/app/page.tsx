'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Copy } from 'lucide-react';

export default function Home() {
  const userEmail = 'confeiteiralurdes@gmail.com';
  const password = 'meuproduto2025';
  const { toast } = useToast();

  const handleCopy = (textToCopy: string, fieldName: string) => {
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: `${fieldName} copiado!`,
      description: `O ${fieldName.toLowerCase()} foi copiado para a área de transferência.`,
    });
  };

  return (
    <main className="max-w-[780px] md:max-w-[640px] mx-auto my-6 px-3.5 pb-7">
      <section className="bg-white rounded-[22px] shadow-custom p-[18px] border border-border">
        <div className="relative w-11/12 mx-auto aspect-[3/2] rounded-[18px] overflow-hidden shadow-lg">
          <Image
            src="https://i.imgur.com/GUkPNBn.png"
            alt="Imagem de doces cor-de-rosa"
            fill
            className="object-cover"
            data-ai-hint="pink cupcake"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="text-center my-4 mx-2.5">
          <div className="text-[22px] font-extrabold tracking-[0.2px]">🍓 Uhuul. Compra Confirmada! 🎉</div>
          <div className="mt-1.5 text-lg text-[#d12a7b] italic font-bold">Obrigada por confiar em mim, sua linda! ❤</div>
          <div className="mt-2.5 text-base">Você agora tem acesso completo ao mundo mágico dos</div>
          <div className="text-base"><strong>✨ Recheios da Vovó ✨</strong></div>
          <div className="mt-1.5 text-[15px] text-foreground">Chega de fogão! Agora é só meter a colher e brilhar nos doces! 🍰🍓</div>
        </div>
      </section>

      <section className="mt-[18px] bg-white border border-border rounded-[22px] shadow-custom p-[14px]" aria-labelledby="acessoTitulo">
        <div id="acessoTitulo" className="bg-card border border-[#f6cfe0] text-[#e22a87] font-black uppercase tracking-[0.5px] py-[14px] px-4 rounded-2xl text-center text-lg">🔒 ACESSO À ÁREA DE MEMBROS</div>
        <div className="text-center text-sm text-[#a25b7e] mt-1.5 mb-1">Suas credenciais estão aqui abaixo ℹ</div>

        <div className="bg-white border border-[#f2d7e3] rounded-2xl p-4 my-3">
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-[34px] h-[34px] grid place-items-center bg-[#f6f0f4] border border-[#ead3df] rounded-[10px] text-xl">👤</div>
            <div className="font-extrabold text-lg">Conecte-se:</div>
          </div>
          <div className="flex justify-center items-center gap-2">
             <span className="inline-block bg-[#ffe7b3] border border-[#f4d77f] rounded-full py-2.5 px-[18px] font-black tracking-[0.8px] text-lg text-black">{userEmail}</span>
             <Button variant="ghost" size="icon" onClick={() => handleCopy(userEmail, 'E-mail')}>
                <Copy className="h-5 w-5 text-muted-foreground" />
             </Button>
          </div>
        </div>

        <div className="bg-white border border-[#f2d7e3] rounded-2xl p-4 my-3">
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-[34px] h-[34px] grid place-items-center bg-[#f6f0f4] border border-[#ead3df] rounded-[10px] text-xl">🔑</div>
            <div className="font-extrabold text-lg">Senha:</div>
          </div>
           <div className="flex justify-center items-center gap-2">
            <span className="inline-block bg-[#ffe7b3] border border-[#f4d77f] rounded-full py-2.5 px-[18px] font-black tracking-[0.8px] text-lg text-black">{password}</span>
            <Button variant="ghost" size="icon" onClick={() => handleCopy(password, 'Senha')}>
                <Copy className="h-5 w-5 text-muted-foreground" />
             </Button>
          </div>
        </div>
        
        <a href="https://mebrosrecheiosdavovo.netlify.app/" target="_blank" rel="noopener noreferrer">
          <Button className="mt-2 bg-rosa-botao hover:bg-rosa-botao-hover text-white border-none w-full py-4 px-[18px] rounded-[28px] text-lg font-black shadow-button transition-transform active:translate-y-px h-auto">
            💖 ENTRE AGORA 💖
          </Button>
        </a>
      </section>

      <section className="mt-[18px] bg-amarelo-card border border-[#eed27d] rounded-[22px] shadow-custom py-4 px-[18px]">
        <h4 className="m-0 mb-2 text-base font-black">💡 Dica rápida:</h4>
        <p className="m-0 text-[15px] leading-snug">Salva esse link nos favoritos e anota a senha num lugar seguro, tá? 🗒 Assim você acessa rapidinho sempre que quiser adoçar sua vida!</p>
      </section>

      <footer className="text-center text-foreground my-[18px] mx-2 text-sm">
        <p className="my-1.5">Se precisar de ajuda, é só me chamar no suporte 💬</p>
        <p className="my-1.5">Te desejo muitas vendas e elogios nos seus docinhos!</p>
        <p className="mt-1.5 text-lg font-extrabold">Um beijo doce,</p>
        <p className="text-lg font-extrabold">🍓 <span className="text-[#d12a7b]">Confeiteira Lurdes</span> ❤</p>
      </footer>
    </main>
  );
}
