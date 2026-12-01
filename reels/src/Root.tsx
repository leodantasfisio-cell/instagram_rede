import {AbsoluteFill, Composition, OffthreadVideo, Still, staticFile} from 'remotion';
import edicaoJson from '../data/edicao.json';
import ortese20cmJson from '../projetos/ortese20cm/edicao.json';
import amputeiJson from '../projetos/amputei/edicao.json';
import bastidoresJson from '../projetos/bastidores/edicao.json';
import protese3dJson from '../projetos/protese3d/edicao.json';
import dennisJson from '../projetos/dennis/edicao.json';
import autoridadeJson from '../projetos/autoridade/edicao.json';
import escAdultoJson from '../projetos/escadulto/edicao.json';
import pisTelaJson from '../projetos/pisada_tela/edicao.json';
import autonomiaJson from '../projetos/autonomia/edicao.json';
import {PisadaTelaReel, EdicaoPisadaTela, duracaoPisadaTela} from './PisadaTela';
import {DivididoReel, EdicaoDividido} from './Dividido';
import pisadaJson from '../projetos/pisada/edicao.json';
import {CapaMontagem, Montagem, type EdicaoMontagem} from './Montagem';
import './marca';
import {Reel} from './Reel';
import {ReactReel, type EdicaoReact} from './React';
import reactJson from '../projetos/react/edicao.json';
import {CapaTexto} from './Telas';
import {duracaoTotal, montarTrechos} from './tempo';
import type {Edicao} from './tipos';

const edicao = edicaoJson as Edicao;

// A capa usa um frame do Reel editado (capa.frame, em segundos do Reel).
const Capa: React.FC<{edicao: Edicao}> = ({edicao}) => {
  const trechos = montarTrechos(edicao.cortes, edicao.velocidade);
  const t =
    trechos.find((c) => edicao.capa.frame >= c.inicioNoReel && edicao.capa.frame < c.inicioNoReel + c.duracaoNoReel) ??
    trechos[0];
  const origem = t.de + (edicao.capa.frame - t.inicioNoReel) * edicao.velocidade;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <OffthreadVideo
        src={staticFile(edicao.fonte)}
        trimBefore={Math.max(0, Math.round(origem * edicao.fps))}
        muted
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
      />
      <CapaTexto titulo={edicao.capa.titulo} subtitulo={edicao.capa.subtitulo} />
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
    <Composition
      id="Reel"
      component={Reel}
      width={1080}
      height={1920}
      fps={edicao.fps}
      durationInFrames={Math.round(duracaoTotal(edicao) * edicao.fps)}
      defaultProps={{edicao}}
    />
    <Composition
      id="Ortese20cm"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((ortese20cmJson as EdicaoMontagem).duracaoFala + (ortese20cmJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: ortese20cmJson as EdicaoMontagem}}
    />
    <Composition
      id="Amputei"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((amputeiJson as EdicaoMontagem).duracaoFala + (amputeiJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: amputeiJson as unknown as EdicaoMontagem}}
    />
    <Still
      id="CapaOrtese20cm"
      component={CapaMontagem}
      width={1080}
      height={1920}
      defaultProps={{
        marca: 'centroAmputados' as const,
        arquivo: 'media/ortese20cm/menino.mp4',
        segundo: 9.5,
        valor: '20 cm',
        sub: 'de diferença entre as pernas',
        etiqueta: 'Órtese sob medida',
      }}
    />
    <Composition
      id="Autonomia"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(autonomiaJson as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: autonomiaJson as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="PisadaTela"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(pisTelaJson as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: pisTelaJson as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="EscAdulto"
      component={DivididoReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((escAdultoJson as EdicaoDividido).duracao + (escAdultoJson as EdicaoDividido).cta.duracao) * 30)}
      defaultProps={{edicao: escAdultoJson as unknown as EdicaoDividido}}
    />
    <Composition
      id="Autoridade"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((autoridadeJson as EdicaoMontagem).duracaoFala + (autoridadeJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: autoridadeJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="Dennis"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((dennisJson as EdicaoMontagem).duracaoFala + (dennisJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: dennisJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="Protese3d"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((protese3dJson as EdicaoMontagem).duracaoFala + (protese3dJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: protese3dJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="Bastidores"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((bastidoresJson as EdicaoMontagem).duracaoFala + (bastidoresJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: bastidoresJson as unknown as EdicaoMontagem}}
    />
    <Still
      id="CapaAmputei"
      component={CapaMontagem}
      width={1080}
      height={1920}
      defaultProps={{
        marca: 'centroAmputados' as const,
        arquivo: 'media/amputei/paula_rua.mp4',
        segundo: 16,
        valor: 'Amputou.',
        sub: 'E agora? O caminho em 7 etapas',
        etiqueta: 'Para quem acabou de amputar',
        tamanho: 190,
      }}
    />
    <Composition
      id="Pisada"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((pisadaJson as EdicaoMontagem).duracaoFala + (pisadaJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: pisadaJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="ReactProtese"
      component={ReactReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round((reactJson as EdicaoReact).duracao * 30)}
      defaultProps={{edicao: reactJson as EdicaoReact}}
    />
    <Still id="Capa" component={Capa} width={1080} height={1920} defaultProps={{edicao}} />
  </>
);
