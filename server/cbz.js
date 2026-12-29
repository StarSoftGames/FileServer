
// var fs = require('fs');
var AdmZip = require('adm-zip');

exports.NIMAGENS = 0

// ---------------------------------------------------------------------------------

var PAGINAS_ORDENADAS = [ 'index 0 não vale' ] // linhas de nomes de páginas
var INDEX = [ 'index 0 não vale'] // apontadores para ordenar as PAGINAS_ORDENADAS 

// ---------------------------------------------------------------------------------

function listar_paginas()
  {
  var result = ''	
  var nome_pagina	
  var last = INDEX.length-1 // o index 0 não vale

  	
  for (var i = 1; i <= last ; i++ )
    {	
    nome_pagina = PAGINAS_ORDENADAS[INDEX[i]]
    result += '[' + i + ':' + nome_pagina + '] '
    }  
  
  console.log( result );
    
  }// listar_paginas

// ---------------------------------------------------------------------------------

function ordenar_ultimo()
  {
  var nome_pagina, nome_pagina0	
  var i
  var last
  var aux 
  	
  last = INDEX.length-1 // o index 0 não vale
  if ( last > 1 )
    {	
    nome_pagina0 = PAGINAS_ORDENADAS[INDEX[last]]
    i = last-1
    nome_pagina = PAGINAS_ORDENADAS[INDEX[i]]
    while ( nome_pagina > nome_pagina0 && i >= 1 )
      {
      // swap
      aux = INDEX[i]
      INDEX[i] = INDEX[i+1]
      INDEX[i+1] = aux
      // next
      i--
      nome_pagina = PAGINAS_ORDENADAS[INDEX[i]]
      }// while
    }// if  	
  }// ordenar_ultimo

// ---------------------------------------------------------------------------------

function inicializar_paginas()
  {
  PAGINAS_ORDENADAS = ['sem index 0']
  INDEX = ['sem index 0']
  }	
  	
// ---------------------------------------------------------------------------------

function acrescentar_pagina( nome_pagina )
  {
  PAGINAS_ORDENADAS.push(nome_pagina)
  INDEX.push( PAGINAS_ORDENADAS.length-1 ) // o índice 0 não vale
  ordenar_ultimo()
  }	
  	
// ---------------------------------------------------------------------------------

function get_pagina( n )
  {
  return( PAGINAS_ORDENADAS[INDEX[n]] )
  }
  	
// ---------------------------------------------------------------------------------


exports.read_cbz = function ( filename, nimagem )
{
  var result
  var imagem
  var nimagens
  var ficheiro_zipado
  var imagem_certa;	

  // console.log( '' );
  // console.log( 'in read_cbz' );
  
  inicializar_paginas()

  // reading archives
  var zip = new AdmZip( filename );
  var zipEntries = zip.getEntries(); // an array of ZipEntry records

  // console.log( 'zipEntries: ' + zipEntries );
      
  nimagens = 0            
  // console.log( 'zip len= ' + zipEntries.length ); 
  // console.log( 'zip[0]= ' + zipEntries[0] ); 
  // console.log( 'zip[0]= ' + zipEntries[0].entryName ); 
  zipEntries.forEach( function(zipEntry) 
    {
    // console.log( 'zipEntry: ' + zipEntry );
    	
    // ficheiro_zipado = zipEntry.name // sem path	
    ficheiro_zipado = zipEntry.entryName // com path (precisa de path) 	
    if ( ficheiro_zipado.search(".jpg") > 0 || ficheiro_zipado.search(".JPG") > 0 || ficheiro_zipado.search(".Jpg") > 0 )
      {
      nimagens++
      acrescentar_pagina( ficheiro_zipado )
      // console.log( 'imagem= ' + ficheiro_zipado.toString('utf8') ); 
      // console.log( 'imagem= ' + ficheiro_zipado ); 
      }// if imagem
	  
	});      
 
  // console.log( 'NIMAGENS= ' + nimagens );
  exports.NIMAGENS = nimagens

  // console.log( 'imagem certa= ' + imagem_certa ); 
  
  if ( nimagem <= nimagens ) // if inside range
  {        
   
  imagem_certa = get_pagina(nimagem)     
  // console.log( 'imagem a tentar ver= ' + imagem_certa );
       
  result = zip.readFile( imagem_certa )
  // console.log("--- readFile toString(base64):\n " + result.substring( 0, 120 ) );
  result = result.toString('base64');
  // console.log("--- readFile toString(base64):\n " + result.substring( 0, 120 ) );

  }// if inside range
    
  // console.log( 'out read_cbz' );
  // console.log( '' );
 
  return( result )
}  



