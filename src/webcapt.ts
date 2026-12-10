import { Command } from 'commander'
import type { ImageFormat, PaperFormat } from 'puppeteer'

import { type GenerateImageOptions, generateImage } from './lib/generate/image.js'
import { type GeneratePdfOptions, generatePDF } from './lib/generate/pdf.js'
import { closeBrowser } from './lib/utils/find-chrome.js'

/** The paper and image formats the help text offers, checked where the command line gives them. */
const PAPER_FORMATS = ['A4', 'letter'] as const satisfies ReadonlyArray<PaperFormat>
const IMAGE_FORMATS = ['png', 'jpeg'] as const satisfies ReadonlyArray<ImageFormat>

const isOneOf = <Format extends string>(
  formats: ReadonlyArray<Format>,
  value: string,
): value is Format => formats.some((format) => format === value)

/** The command line's format, refused with the ones it accepts when it is none of them. */
const parseFormat = <Format extends string>(
  formats: ReadonlyArray<Format>,
  value: string,
): Format => {
  if (isOneOf(formats, value)) return value
  throw new Error(`unknown format ${value}: use one of ${formats.join(', ')}`)
}

class Webcapt {
  constructor(readonly command: Command) {
    this.command
      .name('webcapt')
      .version('0.0.1')
      .description(
        'A simple cli to screen capture web pages and save them to disk as images or pdfs.',
      )

    this.command
      .command('pdf')
      .description('Screenshot the provided url and download as a pdf')
      .option('-u, --url <url>', 'URL to download') // https://www.udemy.com/
      .option('-o, --output <output>', 'Output file name')
      .option(
        '-f, --format <format>',
        'Format of the file to download, options: A4 or letter',
        'A4',
      )
      .action((options: { url: string; output: string; format: string }) => {
        void this.pdf({
          url: options.url,
          pdfOptions: { path: options.output, format: parseFormat(PAPER_FORMATS, options.format) },
        })
      })

    this.command
      .command('img')
      .description('Screenshot the provided url and download as an image')
      .option('-u, --url <url>', 'URL to download') // https://www.udemy.com/
      .option('-o, --output <output>', 'Output file name')
      .option(
        '-f, --format <format>',
        'Format of the file to download, options: png or jpeg',
        'png',
      )
      .action((options: { url: string; output: string; format: string }) => {
        void this.img({
          url: options.url,
          screenshotOptions: {
            path: options.output,
            type: parseFormat(IMAGE_FORMATS, options.format),
          },
        })
      })
  }

  async pdf({ url, pdfOptions = {} }: GeneratePdfOptions): Promise<void> {
    try {
      const outputPath = await generatePDF({
        url,
        pdfOptions,
      })
      console.log(`Generated: ${outputPath}`)
      console.log('Done!')
    } catch (e) {
      if (e instanceof Error) {
        console.error(e.message)
      }
    } finally {
      await closeBrowser()
    }
  }

  async img({ url, screenshotOptions = {} }: GenerateImageOptions): Promise<void> {
    try {
      const outputPath = await generateImage({
        url,
        screenshotOptions,
      })
      console.log(`Generated: ${outputPath}`)
      console.log('Done!')
    } catch (e) {
      if (e instanceof Error) {
        console.error(e.message)
      }
    } finally {
      await closeBrowser()
    }
  }
}

export const webcapt = new Webcapt(new Command())
