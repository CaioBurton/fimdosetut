import type { ReactNode } from 'react'
import { STATUS_LABELS, TIPO_LABELS, ZONA_COLORS, ZONA_LABELS, type Denuncia } from '../../types'
import { Badge } from '../ui/Badge'
import { TextoExpansivel } from '../ui/TextoExpansivel'
import { FotoDenuncia } from './FotoDenuncia'

function formatarData(iso: string) {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function DenunciaCard({
  denuncia,
  actions,
  fotoEmAnalise = false,
  autor,
  fotoAberta = false,
}: {
  denuncia: Denuncia
  actions?: ReactNode
  /** Só para o autor: a foto enviada ainda espera a aprovação da moderação. */
  fotoEmAnalise?: boolean
  /** Só para o admin: quem fez a denúncia (nome, e-mail ou "Anônimo"). */
  autor?: string
  /** A foto já aparece expandida, sem precisar tocar em "Ver foto". */
  fotoAberta?: boolean
}) {
  const parada = denuncia.local_tipo === 'parada'
  const zona = denuncia.linha?.zona ?? 'outras'
  const cor = ZONA_COLORS[zona]

  return (
    <div className="card-brand p-3.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-bold text-brand-green-dark">
            {parada
              ? `Parada${denuncia.referencia_parada?.trim() ? ` · ${denuncia.referencia_parada.trim()}` : ''}`
              : denuncia.linha
                ? `${denuncia.linha.codigo} - ${denuncia.linha.nome}`
                : 'Linha removida'}
          </p>
          <p className="text-xs text-brand-green-dark/70">{formatarData(denuncia.created_at)}
            {autor && <span className="font-bold"> · Autor: {autor}</span>}
          </p>
        </div>
        <Badge color={denuncia.status === 'resolvido' ? '#6b7280' : '#c23838'}>
          {STATUS_LABELS[denuncia.status]}
        </Badge>
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {parada ? (
          <Badge color="#084400" outlined>
            Parada
          </Badge>
        ) : (
          <Badge color={cor}>{ZONA_LABELS[zona]}</Badge>
        )}
        <Badge color="#084400" outlined>
          {TIPO_LABELS[denuncia.tipo]}
        </Badge>
        {denuncia.numero_veiculo && (
          <Badge color="#084400" outlined>
            Veículo {denuncia.numero_veiculo}
          </Badge>
        )}

      </div>
      <TextoExpansivel texto={denuncia.descricao} className="mt-2 text-sm text-brand-green-dark/90" />
      {fotoEmAnalise && !denuncia.foto_path && (
        <p className="mt-2 text-xs font-bold text-brand-green-dark/70">
          Foto em análise: aparece depois que a moderação aprovar.
        </p>
      )}
      {denuncia.foto_path && (
        <FotoDenuncia key={denuncia.foto_path} path={denuncia.foto_path} abertaInicial={fotoAberta} className="mt-2.5" />
      )}
      {actions && <div className="mt-3 flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
