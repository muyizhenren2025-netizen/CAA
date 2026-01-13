
import React from 'react';
import { useLanguage } from './LanguageContext';

const WhatsAppButton: React.FC = () => {
  const { t } = useLanguage();
  // NOTE: Replace '8613812345678' with your actual phone number
  const whatsappNumber = "8613812345678";
  const whatsappMessage = encodeURIComponent("Hello James Yang, I have a strategic inquiry regarding an auto audit.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] group"
    >
      <div className="absolute -inset-1 bg-green-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-200"></div>
      <div className="relative flex items-center gap-3 bg-white text-navy px-6 py-4 rounded-full shadow-2xl border border-green-500/20">
        <div className="bg-[#25D366] p-2 rounded-full text-white">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.143c1.589.943 3.133 1.415 4.75 1.416 5.482.002 9.944-4.461 9.947-9.945.002-2.657-1.032-5.155-2.91-7.034-1.879-1.878-4.375-2.911-7.032-2.911-5.485 0-9.948 4.462-9.95 9.947-.001 1.77.476 3.491 1.382 4.994l-1.05 3.828 3.913-1.027zm11.367-4.606c-.31-.154-1.829-.902-2.11-.1.03-.28-.154-.413-.414-.564-.261-.151-.83-.414-1.127-.565-.297-.151-.512-.226-.739.112-.227.339-.877 1.128-1.075 1.353-.197.226-.395.254-.705.102-.31-.154-1.309-.482-2.492-1.538-.92-.821-1.54-1.835-1.72-2.145-.18-.31-.019-.477.136-.63.14-.138.31-.361.464-.541.155-.181.206-.309.31-.515.102-.206.052-.387-.025-.54-.077-.154-.739-1.776-1.012-2.434-.267-.641-.539-.554-.739-.564-.199-.01-.427-.012-.656-.012-.229 0-.602.086-.917.433-.314.347-1.198 1.173-1.198 2.863s1.231 3.313 1.403 3.541c.171.226 2.423 3.698 5.868 5.187.82.355 1.459.567 1.957.725.824.262 1.574.225 2.167.137.66-.099 1.829-.747 2.086-1.467.257-.721.257-1.337.181-1.467-.076-.131-.282-.206-.593-.361z"/>
          </svg>
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-tighter opacity-60 leading-none">{t('whatsapp_questions')}</span>
          <span className="font-bold text-sm">{t('whatsapp_chat')}</span>
        </div>
      </div>
    </a>
  );
};

export default WhatsAppButton;
