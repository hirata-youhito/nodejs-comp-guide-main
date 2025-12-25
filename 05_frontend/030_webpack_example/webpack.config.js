import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import process from "process";
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
import CopyPlugin from "copy-webpack-plugin";

const __dirname = dirname(fileURLToPath(import.meta.url));

const mode = process.env.NODE_ENV || "development";

export default {
  mode,
  devtool: "source-map",
  entry: "./src/js/index.js",
  output: {
    path: resolve(__dirname, "dist"),
    filename: "js/bundle.js",
  },
  module: {
    rules: [
      {
        enforce: "pre",
        test: /\.m?js$/, // .mjs, .js
        exclude: /node_modules/,
        loader: "eslint-loader",
        options: {
          fix: true,
        },
      },
      {
        test: /\.m?js$/,
        exclude: /node_modules/,
        loader: "babel-loader",
        options: {
          presets: ["@babel/preset-env"],
          plugins: ["@babel/plugin-proposal-optional-chaining"],
        },
      },
      {
        test: /\.scss$/,
        include: resolve(__dirname, "src/scss"),
        use: [
          "style-loader",
          // {
          //   loader: MiniCssExtractPlugin.loader,
          //   options: {
          //     esModule: false,
          //   },
          // },
          "css-loader",
          "postcss-loader",
          "sass-loader",
        ],
      },
      {
        test: /\.(jpe?g|gif|png|svg)$/,
        type: "asset/resource",
        generator: {
          filename: "images/[name][ext]",
        },
      },
    ],
  },
  devServer: {
    open: true,
    port: 9000,
    static: {
      directory: resolve(__dirname, "dist"),
    },
  },
  plugins: [
    // new MiniCssExtractPlugin({
    //   filename: './css/style.css',
    // }),
    new CopyPlugin({
      patterns: [{ from: "index.html", to: "." }],
    }),
  ],
};
