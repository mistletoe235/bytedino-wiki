require('./http')('dist', Number(process.env.PORT || 4387)).then(({ url }) => console.log(url));
