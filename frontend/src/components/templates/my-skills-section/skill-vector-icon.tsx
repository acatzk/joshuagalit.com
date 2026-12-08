import React from 'react'
import {
  Bug,
  Cpu,
  Database,
  Globe,
  Key,
  Layers,
  Lock,
  Monitor,
  Network,
  Server,
  Shield,
  Smartphone,
  Terminal,
  Wifi
} from 'lucide-react'

import { SkillIconKey } from '~/utils/constant/my-skills'

type SkillVectorIconProps = {
  icon: SkillIconKey
}

export const SkillVectorIcon = ({ icon }: SkillVectorIconProps): JSX.Element => {
  const className = 'h-4 w-4'

  switch (icon) {
    case 'shield':
      return <Shield className={className} />
    case 'network':
      return <Network className={className} />
    case 'terminal':
      return <Terminal className={className} />
    case 'lock':
      return <Lock className={className} />
    case 'bug':
      return <Bug className={className} />
    case 'wifi':
      return <Wifi className={className} />
    case 'key':
      return <Key className={className} />
    case 'cpu':
      return <Cpu className={className} />
    case 'monitor':
      return <Monitor className={className} />
    case 'smartphone':
      return <Smartphone className={className} />
    case 'layers':
      return <Layers className={className} />
    case 'database':
      return <Database className={className} />
    case 'globe':
      return <Globe className={className} />
    case 'server':
      return <Server className={className} />
  }
}
