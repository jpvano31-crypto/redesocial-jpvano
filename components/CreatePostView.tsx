
import React, { useState, useRef } from 'react';
import { X, Image, Video, Film, Check, Loader2, Send } from 'lucide-react';
import { Post, User, Story } from '../types';

interface CreatePostViewProps {
  onCreated: (content: Post | Story) => void;
  currentUser: User;
}

type FilterType = 'none' | 'bw' | 'sepia' | 'vintage';
type ContentType = 'post' | 'story';

const CreatePostView: React.FC<CreatePostViewProps> = ({ onCreated, currentUser }) => {
  const [caption, setCaption] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [contentType, setContentType] = useState<ContentType>('post');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('none');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filters = [
    { id: 'none', label: 'NORMAL' },
    { id: 'bw', label: 'P&B', class: 'filter-bw' },
    { id: 'sepia', label: 'SÉPIA', class: 'filter-sepia' },
    { id: 'vintage', label: 'VINTAGE', class: 'filter-vintage' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedMedia(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = () => {
    if (!selectedMedia) return;
    setIsUploading(true);

    setTimeout(() => {
      if (contentType === 'post') {
        const newPost: Post = {
          id: `p-${Date.now()}`,
          userId: currentUser.id,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          mediaUrl: selectedMedia,
          mediaType: mediaType,
          caption: caption,
          likesCount: 0,
          hasLiked: false,
          comments: [],
          timestamp: 'Agora',
          isVerifiedUser: currentUser.isVerified
        };
        onCreated(newPost);
      } else {
        const newStory: Story = {
          id: `s-${Date.now()}`,
          userId: currentUser.id,
          username: currentUser.username,
          userAvatar: currentUser.avatar,
          mediaUrl: selectedMedia,
          mediaType: mediaType,
          timestamp: Date.now()
        };
        onCreated(newStory);
      }
      setIsUploading(false);
    }, 2000);
  };

  const getFilterClass = (fid: FilterType) => {
    switch(fid) {
      case 'bw': return 'filter-bw';
      case 'sepia': return 'filter-sepia';
      case 'vintage': return 'filter-vintage';
      default: return '';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        <h2 className="text-xs font-black uppercase tracking-widest">Criar Conteúdo</h2>
        <button 
          onClick={handleCreate}
          disabled={!selectedMedia || isUploading}
          className={`text-black font-black text-xs uppercase tracking-widest ${(!selectedMedia || isUploading) ? 'opacity-20' : ''}`}
        >
          {isUploading ? <Loader2 className="animate-spin w-4 h-4" /> : 'Compartilhar'}
        </button>
      </header>

      <div className="flex bg-gray-50 p-2 space-x-2">
        <button 
          onClick={() => setContentType('post')}
          className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${contentType === 'post' ? 'bg-black text-white' : 'text-gray-400'}`}
        >
          Publicação
        </button>
        <button 
          onClick={() => setContentType('story')}
          className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${contentType === 'story' ? 'bg-black text-white' : 'text-gray-400'}`}
        >
          Story
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-0 space-y-0">
        <div className="relative aspect-[4/5] bg-gray-50 group border-b border-gray-100">
          {selectedMedia ? (
            mediaType === 'image' ? (
              <img src={selectedMedia} className={`w-full h-full object-cover ${getFilterClass(activeFilter)}`} />
            ) : (
              <video src={selectedMedia} className={`w-full h-full object-cover ${getFilterClass(activeFilter)}`} controls muted />
            )
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-200">
              <Film className="w-12 h-12 mb-2" />
              <p className="text-[10px] font-black uppercase tracking-widest">Selecionar mídia</p>
            </div>
          )}
          
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
            <button 
              onClick={() => { setMediaType('image'); fileInputRef.current?.click(); }}
              className="bg-black/90 p-3 rounded-full text-white shadow-xl"
            >
              <Image className="w-5 h-5" />
            </button>
            <button 
              onClick={() => { setMediaType('video'); fileInputRef.current?.click(); }}
              className="bg-black/90 p-3 rounded-full text-white shadow-xl"
            >
              <Video className="w-5 h-5" />
            </button>
          </div>
        </div>

        {selectedMedia && contentType === 'post' && (
          <div className="px-4 py-6 border-b border-gray-100">
             <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-4">Filtros sugeridos</p>
             <div className="flex space-x-4 overflow-x-auto no-scrollbar">
                {filters.map(f => (
                  <button 
                    key={f.id}
                    onClick={() => setActiveFilter(f.id as FilterType)}
                    className="flex flex-col items-center flex-shrink-0 space-y-2"
                  >
                    <div className={`w-14 h-14 rounded-lg bg-gray-200 overflow-hidden border-2 ${activeFilter === f.id ? 'border-black' : 'border-transparent'}`}>
                       <img src={selectedMedia} className={`w-full h-full object-cover ${getFilterClass(f.id as FilterType)}`} />
                    </div>
                    <span className={`text-[9px] font-black uppercase tracking-tighter ${activeFilter === f.id ? 'text-black' : 'text-gray-300'}`}>{f.label}</span>
                  </button>
                ))}
             </div>
          </div>
        )}

        {contentType === 'post' && (
          <div className="p-6 space-y-8">
            <div className="flex items-start space-x-4">
              <img src={currentUser.avatar} className="w-10 h-10 rounded-full object-cover border" />
              <textarea 
                placeholder="ESCREVA UMA LEGENDA..." 
                className="flex-1 min-h-[120px] border-none focus:ring-0 text-xs font-bold uppercase tracking-widest placeholder-gray-200 outline-none leading-relaxed"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>
          </div>
        )}

        {contentType === 'story' && selectedMedia && (
          <div className="p-8 text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-300">Este conteúdo ficará disponível por 24h para seus seguidores.</p>
          </div>
        )}
      </div>
      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept={mediaType === 'image' ? "image/*" : "video/*"} className="hidden" />
    </div>
  );
};

export default CreatePostView;
