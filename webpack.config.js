const HtmlWebpackPlugin = require('html-webpack-plugin')
module.exports={
    devtool:'cheap-module-source-map',

    module:{
        rules: [
            {
              test: /\.js$/,
              exclude: /node_modules/,
              loader: 'babel-loader'
            },
            {

                test: /\.(gif|png|jpe?g|svg)$/i,
             
                use:[  'file-loader',
                {
                    
                  loader: 'image-webpack-loader',
                  options: { }
                },
                ]
            },
            {
                test:/\.css$/,
                use:['style-loader','css-loader']
            }
          ]
    },    
    plugins:[
        new HtmlWebpackPlugin({
            template: 'index.html'
        })
    ],
    devServer :{
        open: true,
        overlay: true,
        historyApiFallback: true,
    }
}