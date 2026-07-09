'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from '@/components/ui/dialog'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Settings, Volume2, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useTTS, VoiceInfo } from '@/hooks/use-tts'
import { useTranslation } from '@/hooks/use-translation'

interface TTSControlsProps {
  tts: ReturnType<typeof useTTS>
}

export function TTSControls({ tts }: TTSControlsProps) {
  const [open, setOpen] = useState(false)
  const { t } = useTranslation()

  if (!tts.isSupported) {
    return (
      <div className="flex items-center gap-2 text-xs text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
        <AlertCircle className="w-3 h-3" />
        TTS չի աջակցվում
      </div>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Settings className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Volume2 className="w-5 h-5" />
            {t('settings.title')} - TTS
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Հայերեն ձայնի կարգավիճակ */}
          <div className="p-3 rounded-lg bg-green-50 border border-green-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600" />
              <div className="text-sm text-green-800">
                ✅ {t('tts.working')}
              </div>
            </div>
          </div>

          {/* Ընթացիկ engine */}
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            {t('tts.engine')}՝ <strong>Google Translate TTS (հայերեն)</strong>
          </div>

          {/* Ձայնի ընտրություն */}
          <div className="space-y-2">
            <Label>{t('tts.select_voice')}</Label>
            <Select
              value={tts.selectedVoice?.voiceURI || ''}
              onValueChange={(value) => {
                const voice = tts.voices.find(v => v.voiceURI === value)
                if (voice) tts.setVoice(voice)
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Ընտրել ձայն..." />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {/* Հայերեն ձայներ */}
                {tts.armenianVoices.length > 0 && (
                  <>
                    <div className="px-2 py-1 text-xs font-semibold text-green-600">
                      Հայերեն ձայներ
                    </div>
                    {tts.armenianVoices.map((voice: VoiceInfo) => (
                      <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
                        {voice.name} ({voice.lang})
                      </SelectItem>
                    ))}
                  </>
                )}
                {/* Այլ ձայներ */}
                <div className="px-2 py-1 text-xs font-semibold text-gray-500">
                  Այլ ձայներ
                </div>
                {tts.voices
                  .filter(v => !v.isArmenian)
                  .slice(0, 20)
                  .map((voice: VoiceInfo) => (
                    <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
                      {voice.name} ({voice.lang})
                    </SelectItem>
                  ))
                }
              </SelectContent>
            </Select>
          </div>

          {/* {t('tts.speed')} */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>{t('tts.speed')}</Label>
              <span className="text-sm text-gray-500">{tts.rate.toFixed(1)}x</span>
            </div>
            <Slider
              value={[tts.rate]}
              onValueChange={([value]) => tts.setRate(value)}
              min={0.5}
              max={1.5}
              step={0.1}
            />
          </div>

          {/* {t('tts.pitch')} */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>{t('tts.pitch')}</Label>
              <span className="text-sm text-gray-500">{tts.pitch.toFixed(1)}</span>
            </div>
            <Slider
              value={[tts.pitch]}
              onValueChange={([value]) => tts.setPitch(value)}
              min={0.5}
              max={1.5}
              step={0.1}
            />
          </div>

          {/* {t('tts.volume')} */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <Label>{t('tts.volume')}</Label>
              <span className="text-sm text-gray-500">{Math.round(tts.volume * 100)}%</span>
            </div>
            <Slider
              value={[tts.volume]}
              onValueChange={([value]) => tts.setVolume(value)}
              min={0}
              max={1}
              step={0.1}
            />
          </div>

          {/* Փորձարկում */}
          <Button
            variant="outline"
            className="w-full"
            onClick={() => tts.speak('Բարև, սա ձայնային ընթերցման փորձարկումն է:')}
          >
            {t('tts.test_voice')}
          </Button>

          {/* Խորհուրդ */}
          <div className="text-xs text-gray-500 bg-blue-50 p-3 rounded-lg border border-blue-200">
            ℹ️ <strong>Ինֆորմացիա՝</strong>
            <br />• Հայերեն տեքստը կարդացվում է Google TTS-ով (անվճար)
            <br />• Եթե ունեք համակարգային հայերեն ձայն՝ կարող եք ընտրել այն վերևում
            <br />• Chrome-ում կարող եք տեղադրել «Armenian TTS» ընդլայնում
            <br />• Android-ում կարող եք տեղադրել Armenian TTS Engine
            <br />• iOS-ում Settings → Accessibility → Spoken Content → Voices → Armenian
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
