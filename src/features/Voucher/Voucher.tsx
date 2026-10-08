import { Show } from 'solid-js'
import type { Component } from 'solid-js'
import ArticleBanner from '../../components/ArticleBanner/ArticleBanner'
import { Locale } from '../../enums/Locale'
import type { BakedArticle } from '../../types/BakedArticle'
import type { LocalizedString } from '../../types/LocalizedString'

type Props = {
    banner: BakedArticle
}

const defaultLinkText: LocalizedString = {
    [Locale.English]: 'Buy a voucher',
    [Locale.German]: 'Gutschein kaufen',
}

const Voucher: Component<Props> = (props) => {
    const linkText = () =>
        props.banner.buttonText?.english && props.banner.buttonText?.german
            ? props.banner.buttonText
            : defaultLinkText

    return (
        <Show when={props.banner.subtitle !== null}>
            <ArticleBanner
                title={props.banner.title}
                subtitle={props.banner.subtitle!}
                content={props.banner.content}
                linkText={linkText()}
                linkUrl={props.banner.buttonLink ?? '#tebi-giftcards'}
                image={props.banner.image}
            />
        </Show>
    )
}

export default Voucher
