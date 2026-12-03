// Configurações do site num lugar só.
// WHATSAPP: só números, com 55 + DDD (ex.: "5547999999999").
// Vazio = o botão de WhatsApp fica desativado. Durante os testes, usar o número
// da equipe; só trocar pelo da Bernardete depois que ela autorizar.
export const WHATSAPP = "5547997115757"; // número de TESTE da equipe; trocar pelo da ONG quando ela autorizar

export const INSTAGRAM_URL = "https://www.instagram.com/amopeludinhos_itajai/";

// Os animais exibidos por enquanto são FICTÍCIOS (exemplo para a apresentação).
export const DADOS_DE_EXEMPLO = true;

export function linkWhatsApp(texto: string): string | null {
  if (!WHATSAPP) return null;
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}
