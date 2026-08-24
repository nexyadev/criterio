import { Badge } from '../ui/Badge'

// Este aviso diferencia uma tela visualmente pronta de uma funcionalidade
// integrada. Ele deve permanecer enquanto os dados vierem de src/mocks/.
export function MockNotice() {
  return <Badge variant="warning">Mock visual — sem integração</Badge>
}
