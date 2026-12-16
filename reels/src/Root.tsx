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
import diamovJson from '../projetos/diamov/edicao.json';
import ecoJson from '../projetos/ecossistema/edicao.json';
import fimJson from '../projetos/fimdeano/edicao.json';
import encaixesJson from '../projetos/encaixes/edicao.json';
import esperarJson from '../projetos/esperar/edicao.json';
import lote_reel_antes_depois from '../projetos/lote_dez/reel_antes_depois.json';
import rosiJson from '../projetos/rosicleia/edicao.json';
import lote_reel_etapas from '../projetos/lote_dez/reel_etapas.json';
import lote_reel_treinos from '../projetos/lote_dez/reel_treinos.json';
import lote_s01_pergunta from '../projetos/lote_dez/s01_pergunta.json';
import lote_s02_ajuste from '../projetos/lote_dez/s02_ajuste.json';
import lote_s03_oficina from '../projetos/lote_dez/s03_oficina.json';
import lote_s04_enquete from '../projetos/lote_dez/s04_enquete.json';
import lote_s05_esteira from '../projetos/lote_dez/s05_esteira.json';
import lote_s06_postura from '../projetos/lote_dez/s06_postura.json';
import lote_s07_enquete from '../projetos/lote_dez/s07_enquete.json';
import lote_s08_junto from '../projetos/lote_dez/s08_junto.json';
import lote_s09_colocar from '../projetos/lote_dez/s09_colocar.json';
import lote_s10_link from '../projetos/lote_dez/s10_link.json';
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
      id="Rosicleia"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((rosiJson as EdicaoMontagem).duracaoFala + (rosiJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: rosiJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="Lote-reel-antes-depois"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_reel_antes_depois as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_reel_antes_depois as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-reel-etapas"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_reel_etapas as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_reel_etapas as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-reel-treinos"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_reel_treinos as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_reel_treinos as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s01-pergunta"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s01_pergunta as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s01_pergunta as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s02-ajuste"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s02_ajuste as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s02_ajuste as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s03-oficina"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s03_oficina as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s03_oficina as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s04-enquete"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s04_enquete as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s04_enquete as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s05-esteira"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s05_esteira as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s05_esteira as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s06-postura"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s06_postura as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s06_postura as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s07-enquete"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s07_enquete as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s07_enquete as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s08-junto"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s08_junto as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s08_junto as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s09-colocar"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s09_colocar as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s09_colocar as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Lote-s10-link"
      component={PisadaTelaReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(duracaoPisadaTela(lote_s10_link as unknown as EdicaoPisadaTela) * 30)}
      defaultProps={{edicao: lote_s10_link as unknown as EdicaoPisadaTela}}
    />
    <Composition
      id="Esperar"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((esperarJson as EdicaoMontagem).duracaoFala + (esperarJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: esperarJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="Encaixes"
      component={DivididoReel}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((encaixesJson as EdicaoDividido).duracao + (encaixesJson as EdicaoDividido).cta.duracao) * 30)}
      defaultProps={{edicao: encaixesJson as unknown as EdicaoDividido}}
    />
    <Composition
      id="FimDeAno"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((fimJson as EdicaoMontagem).duracaoFala + (fimJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: fimJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="Ecossistema"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((ecoJson as EdicaoMontagem).duracaoFala + (ecoJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: ecoJson as unknown as EdicaoMontagem}}
    />
    <Composition
      id="DiaMov"
      component={Montagem}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={Math.round(((diamovJson as EdicaoMontagem).duracaoFala + (diamovJson as EdicaoMontagem).cta.duracao) * 30)}
      defaultProps={{edicao: diamovJson as unknown as EdicaoMontagem}}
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
